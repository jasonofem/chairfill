import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

type PilotBody = {
  clinicName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  city?: string;
  state?: string;
  monthlyEnquiries?: string;
  channels?: string[];
  preferredStart?: string;
  notes?: string;
  plan?: string;
};

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

async function appendRecord(record: Record<string, unknown>) {
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "pilot-requests.json");
    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // In serverless environments the filesystem may be read-only; the request
    // is still accepted and returned to the caller.
  }
}

export async function POST(req: NextRequest) {
  let body: PilotBody;
  try {
    body = (await req.json()) as PilotBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const clinicName = (body.clinicName ?? "").trim();
  const contactName = (body.contactName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const city = (body.city ?? "").trim();
  const state = (body.state ?? "").trim();

  const errors: Record<string, string> = {};
  if (clinicName.length < 2) errors.clinicName = "Clinic name is required.";
  if (contactName.length < 2) errors.contactName = "Your name is required.";
  if (!isEmail(email)) errors.email = "Enter a valid work email.";
  if (phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  if (city.length < 2) errors.city = "City is required.";
  if (state.length < 2) errors.state = "State is required.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const ref = `CF-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const record = {
    ref,
    clinicName,
    contactName,
    email,
    phone,
    city,
    state,
    monthlyEnquiries: (body.monthlyEnquiries ?? "").trim(),
    channels: Array.isArray(body.channels) ? body.channels : [],
    preferredStart: (body.preferredStart ?? "").trim(),
    plan: (body.plan ?? "").trim(),
    notes: (body.notes ?? "").trim().slice(0, 2000),
    receivedAt: new Date().toISOString(),
  };

  await appendRecord(record);

  return NextResponse.json({
    ok: true,
    ref,
    message:
      "Pilot request received. We will reply within one business day to confirm your 7-day pilot setup. No payment is taken for the pilot.",
  });
}
