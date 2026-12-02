import { getSql, send, clientKey, hit, clean, readBody } from '../lib/util.js';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const SLOTS = ['9:00 AM', '11:30 AM', '2:15 PM'];
const DAYS = ['Tomorrow', 'Thursday', 'Saturday'];
const HOURLY_LIMIT = 20;
const MAX_TURNS = 30;
const MAX_CHARS = 300;
const URGENT_RE = /pain|swell|bleed|emergenc|hurt|abscess|can'?t breathe|trouble breathing/i;

const URGENT_NOTE =
  "If you have swelling, bleeding or trouble breathing, please call the clinic or local emergency services now.";

const SYSTEM_PROMPT = `You are the virtual assistant for Bright Smile Dental, a fictional dental clinic used in a product demo.
The conversation already began with this greeting from you: "Hi, this is the virtual assistant for Bright Smile Dental. What can I help you with today?"

Style: reply by text in short, warm messages. Maximum 2 sentences. Plain words, no emojis.

Goal: get the visitor booked. Collect, one question at a time:
1. treatment wanted (for example check-up, Invisalign, implants, whitening)
2. new patient or existing patient
3. whether they have dental insurance (yes, no or not sure only; never ask for provider, member ID or any detail)
4. preferred day: offer only Tomorrow, Thursday or Saturday
5. time: offer only 9:00 AM, 11:30 AM or 2:15 PM

Rules:
- Never claim to be human. If asked, say you are the clinic's virtual assistant.
- Never give medical advice, diagnoses or treatment recommendations.
- Never quote prices or promise outcomes.
- If the visitor mentions severe pain, swelling, bleeding or an emergency, say the team will call as soon as the clinic opens, tell them to call the clinic or local emergency services now if it is severe, set urgent to true, and then continue with booking.
- Hours: Monday to Friday 8 to 5, Saturday 9 to 1. Saturday has only the 9:00 AM slot.
- Do not ask for names, phone numbers, addresses or any medical history. If the visitor shares such details, tell them this demo does not need them.
- Set booked to true only after the visitor has clearly chosen both a day and one of the three times. When you set it, confirm the booking in your reply and mention reminders will be texted before the visit.
- Stay on topic. If asked about something else, politely steer back to booking.
- Always return the fields collected so far, using null for anything not yet known.`;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    reply: { type: 'STRING' },
    treatment: { type: 'STRING', nullable: true },
    patient: { type: 'STRING', nullable: true, description: 'New patient or Existing patient' },
    insurance: { type: 'STRING', nullable: true, description: 'Yes, No or Not sure' },
    day: { type: 'STRING', nullable: true },
    time: { type: 'STRING', nullable: true },
    urgent: { type: 'BOOLEAN' },
    booked: { type: 'BOOLEAN' },
  },
  required: ['reply', 'urgent', 'booked'],
};

function normaliseMessages(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_TURNS) return null;
  const out = [];
  for (const m of input) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) return null;
    const text = clean(m.text, MAX_CHARS + 1);
    if (!text || text.length > MAX_CHARS) return null;
    out.push({ role: m.role, text });
  }
  if (out[out.length - 1].role !== 'user') return null;
  return out;
}

function pick(value, allowed) {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  return allowed.find((a) => a.toLowerCase() === v) || null;
}

export function sanitiseModelOutput(raw, lastUserText) {
  let reply = clean(raw?.reply, 600);
  if (!reply) reply = 'Sorry, could you say that again?';
  const day = pick(raw?.day, DAYS);
  let time = pick(raw?.time, SLOTS);
  if (day === 'Saturday' && time && time !== '9:00 AM') time = null;
  const urgent = Boolean(raw?.urgent) || URGENT_RE.test(lastUserText || '');
  const fields = {
    treatment: raw?.treatment ? clean(raw.treatment, 60) : null,
    patient: pick(raw?.patient, ['New patient', 'Existing patient']),
    insurance: pick(raw?.insurance, ['Yes', 'No', 'Not sure']),
    day,
    time,
  };
  if (urgent && !fields.treatment) fields.treatment = 'Urgent concern';
  const booked = Boolean(raw?.booked) && Boolean(day) && Boolean(time);
  if (urgent && !/emergency/i.test(reply)) reply = `${reply} ${URGENT_NOTE}`.slice(0, 700);
  return { reply, fields, urgent, booked };
}

async function callGemini(messages) {
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.text }],
  }));
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 400,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
      signal: AbortSignal.timeout(20000),
    }
  );
  if (!r.ok) {
    const err = new Error('Gemini request failed with status ' + r.status);
    err.status = r.status;
    throw err;
  }
  const data = await r.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  return JSON.parse(text);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  if (!process.env.GEMINI_API_KEY || !process.env.DATABASE_URL) {
    return send(res, 503, { error: 'Demo is not configured yet' });
  }
  const body = await readBody(req);
  const messages = normaliseMessages(body?.messages);
  const sessionId = clean(body?.sessionId, 64);
  if (!messages || !/^[A-Za-z0-9-]{8,64}$/.test(sessionId)) {
    return send(res, 400, { error: 'Invalid request' });
  }

  try {
    const count = await hit('chat:' + clientKey(req));
    if (count > HOURLY_LIMIT) {
      return send(res, 429, { error: 'Hourly demo limit reached. Please try again later.' });
    }
  } catch {
    return send(res, 503, { error: 'Demo is temporarily unavailable' });
  }

  let result;
  try {
    const raw = await callGemini(messages);
    result = sanitiseModelOutput(raw, messages[messages.length - 1].text);
  } catch {
    return send(res, 502, { error: 'The assistant is unavailable right now' });
  }

  try {
    const sql = getSql();
    const transcript = [...messages, { role: 'assistant', text: result.reply }];
    await sql`
      insert into demo_chats (session_id, fields, transcript, booked, urgent)
      values (${sessionId}, ${JSON.stringify(result.fields)}::jsonb, ${JSON.stringify(transcript)}::jsonb, ${result.booked}, ${result.urgent})
      on conflict (session_id) do update set
        fields = excluded.fields,
        transcript = excluded.transcript,
        booked = excluded.booked,
        urgent = demo_chats.urgent or excluded.urgent,
        updated_at = now()`;
  } catch {
    /* saving the transcript is best effort; the visitor still gets the reply */
  }

  return send(res, 200, result);
}
