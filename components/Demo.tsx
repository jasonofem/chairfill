"use client";

import { useEffect, useRef, useState } from "react";
import {
  DemoContext,
  Slot,
  getBotReply,
  greeting,
  initialContext,
} from "@/lib/demo-logic";

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  meta?: string;
};

type Booking = {
  id: string;
  patientName: string;
  phone: string;
  service: string;
  slotLabel: string;
  status: string;
  confirmation: string;
};

let msgId = 0;
function nextId() {
  msgId += 1;
  return msgId;
}

export default function Demo() {
  const [ctx, setCtx] = useState<DemoContext>(initialContext);
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId(), from: "bot", text: greeting(), meta: "Maple Street Dental · Demo" },
  ]);
  const [quick, setQuick] = useState<string[]>([
    "Book a cleaning",
    "I have tooth pain",
    "Check opening hours",
    "Insurance question",
  ]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [bookingError, setBookingError] = useState("");
  const [saving, setSaving] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, typing, slots]);

  function pushBot(text: string, meta?: string) {
    setMessages((m) => [...m, { id: nextId(), from: "bot", text, meta }]);
  }

  function handleUserText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing || saving) return;
    setMessages((m) => [...m, { id: nextId(), from: "user", text: trimmed }]);
    setInput("");
    setSlots([]);
    setQuick([]);
    setTyping(true);

    const result = getBotReply(trimmed, ctx);
    window.setTimeout(() => {
      setTyping(false);
      setCtx(result.ctx);
      pushBot(result.reply, "Replied in under 60 seconds · Demo");
      if (result.quick.length) setQuick(result.quick);
      if (result.slots && result.slots.length) setSlots(result.slots);
    }, 650);
  }

  async function chooseSlot(slot: Slot) {
    if (saving) return;
    setSaving(true);
    setBookingError("");
    setSlots([]);
    setMessages((m) => [
      ...m,
      { id: nextId(), from: "user", text: `Book ${slot.label}` },
    ]);
    setTyping(true);

    const payload = {
      patientName: ctx.name,
      phone: ctx.phone,
      service: ctx.service || "New patient visit",
      slotLabel: slot.label,
      slotIso: slot.iso,
      channel: "Web chat (demo)",
    };

    try {
      const res = await fetch("/api/demo-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Booking failed. Please try again.");
      }
      const newBooking: Booking = {
        id: data.bookingId,
        patientName: payload.patientName,
        phone: payload.phone,
        service: payload.service,
        slotLabel: slot.label,
        status: data.status,
        confirmation: data.confirmation,
      };
      setBooking(newBooking);
      setCtx((c) => ({ ...c, stage: "done" }));
      setTyping(false);
      pushBot(
        [
          `Booked. ${newBooking.patientName.split(" ")[0]}, you are scheduled for ${slot.label} (${newBooking.service}).`,
          newBooking.confirmation,
          "A reminder will go out 24 hours before. If you need to reschedule, just reply here.",
        ].join("\n"),
        `Booking ${newBooking.id} · Confirmation sent`
      );
      setQuick(["Book another visit", "Check opening hours"]);
    } catch (e) {
      setTyping(false);
      setBookingError(e instanceof Error ? e.message : "Booking failed. Please try again.");
      pushBot("Something went wrong while booking. Please try choosing a time again, or call the office directly.", "Demo");
    } finally {
      setSaving(false);
    }
  }

  function reset() {
    msgId = 0;
    setCtx(initialContext);
    setMessages([{ id: nextId(), from: "bot", text: greeting(), meta: "Maple Street Dental · Demo" }]);
    setQuick(["Book a cleaning", "I have tooth pain", "Check opening hours", "Insurance question"]);
    setSlots([]);
    setInput("");
    setBooking(null);
    setBookingError("");
  }

  return (
    <section className="section" id="demo" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Interactive demo</span>
          <h2 className="serif">Chat with the assistant. Watch the front desk.</h2>
          <p>
            This is a fictional clinic — Maple Street Dental — with no real patient
            data. Type or tap a quick reply to book a slot. The panel on the right
            shows exactly what your front desk would see.
          </p>
        </div>

        <div className="demo-shell">
          <div className="chat" aria-label="Demo chat with fictional clinic assistant">
            <div className="chat-head">
              <div>
                <strong>Maple Street Dental — front desk</strong>
                <small>Demo clinic · Replies in under 60 seconds</small>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={reset} type="button">
                Reset demo
              </button>
            </div>

            <div className="chat-log" ref={logRef} aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`msg ${m.from}`}>
                  {m.text}
                  {m.meta ? <span className="meta">{m.meta}</span> : null}
                </div>
              ))}
              {slots.length > 0 ? (
                <div className="msg bot" style={{ maxWidth: "100%" }}>
                  Choose a time:
                  <div className="slot-grid">
                    {slots.map((s) => (
                      <button key={s.id} className="slot-btn" onClick={() => chooseSlot(s)} disabled={saving} type="button">
                        {s.label}
                        <small>{ctx.service || "Appointment"} · Tap to book</small>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {typing ? (
                <div className="msg bot">
                  <span className="typing" aria-label="Assistant is typing"><i /><i /><i /></span>
                </div>
              ) : null}
            </div>

            {quick.length > 0 ? (
              <div className="quick" aria-label="Quick replies">
                {quick.map((q) => (
                  <button key={q} className="chip" onClick={() => handleUserText(q)} type="button">
                    {q}
                  </button>
                ))}
              </div>
            ) : null}

            {bookingError ? <p className="error" style={{ padding: "0 16px" }}>{bookingError}</p> : null}

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault();
                handleUserText(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message… try “book a cleaning”"
                aria-label="Type your message"
                autoComplete="off"
              />
              <button type="submit" disabled={typing || saving}>
                Send
              </button>
            </form>
          </div>

          <div className="frontdesk" aria-label="Front desk view">
            <div className="slip">
              <div className="slip-head">
                <strong>Front desk view — live</strong>
                <span className="pill"><span className="dot" /> Web chat</span>
              </div>
              <div className="slip-body">
                <dl className="kv">
                  <dt>Channel</dt><dd>Web chat (demo)</dd>
                  <dt>Response time</dt><dd>Under 60 seconds</dd>
                  <dt>Status</dt><dd>{booking ? "Booked" : ctx.stage === "collect_name" || ctx.stage === "collect_phone" ? "Collecting details" : "In conversation"}</dd>
                  <dt>Service</dt><dd>{ctx.service || "Not yet chosen"}</dd>
                  <dt>Patient</dt><dd>{ctx.name || "—"}</dd>
                  <dt>Phone</dt><dd>{ctx.phone || "—"}</dd>
                </dl>
                <ul className="timeline">
                  <li>
                    <span className="t">Now</span>
                    <span>Enquiry received and answered automatically.<small>Transcript saved to inbox</small></span>
                  </li>
                  <li>
                    <span className="t">Next</span>
                    <span>{booking ? "Confirmation text sent. Reminder scheduled 24h before." : "Waiting for patient to choose a slot…"}</span>
                  </li>
                  <li>
                    <span className="t">After</span>
                    <span>No-show follow-up armed if patient misses.<small>Front desk can take over anytime</small></span>
                  </li>
                </ul>
              </div>
            </div>

            {booking ? (
              <div className="slip booking-card">
                <div className="slip-head">
                  <strong>Booked appointment</strong>
                  <span className="pill"><span className="dot" /> {booking.status}</span>
                </div>
                <div className="slip-body">
                  <dl className="kv">
                    <dt>Booking ID</dt><dd>{booking.id}</dd>
                    <dt>Patient</dt><dd>{booking.patientName}</dd>
                    <dt>Service</dt><dd>{booking.service}</dd>
                    <dt>Time</dt><dd>{booking.slotLabel}</dd>
                    <dt>Phone</dt><dd>{booking.phone}</dd>
                  </dl>
                  <p className="small muted" style={{ margin: "12px 0 0" }}>{booking.confirmation}</p>
                  <p className="small muted" style={{ margin: "8px 0 0" }}>
                    Fictional demo booking. No real appointment was made and no real
                    text was sent.
                  </p>
                </div>
              </div>
            ) : (
              <div className="empty">
                <strong>No booking yet.</strong>
                <p style={{ margin: "6px 0 0" }}>
                  Book a slot in the chat and the confirmed appointment will appear
                  here — just as it would on your front desk.
                </p>
              </div>
            )}

            <div className="card">
              <h3>What to notice</h3>
              <p>
                The patient never waits on hold. The front desk never retypes the
                details. If the patient asks for a person, the full transcript is
                handed over with the booking already in place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
