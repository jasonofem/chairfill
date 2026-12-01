"use client";

import { useState } from "react";

const CHANNELS = [
  "Missed calls",
  "Website forms",
  "Text messages",
  "Facebook messages",
  "Instagram messages",
];

type Errors = Record<string, string>;

export default function PilotForm() {
  const [clinicName, setClinicName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [monthlyEnquiries, setMonthlyEnquiries] = useState("100–300");
  const [channels, setChannels] = useState<string[]>(["Missed calls", "Website forms"]);
  const [preferredStart, setPreferredStart] = useState("");
  const [plan, setPlan] = useState("Growth — $997/mo");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");
  const [serverError, setServerError] = useState("");

  function toggleChannel(c: string) {
    setChannels((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    const next: Errors = {};
    if (clinicName.trim().length < 2) next.clinicName = "Clinic name is required.";
    if (contactName.trim().length < 2) next.contactName = "Your name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid work email.";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid phone number.";
    if (city.trim().length < 2) next.city = "City is required.";
    if (state.trim().length < 2) next.state = "State is required.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicName, contactName, email, phone, city, state,
          monthlyEnquiries, channels, preferredStart, plan, notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        else setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }
      setRef(data.ref);
      setStatus("done");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <section className="section" id="pilot">
        <div className="wrap" style={{ maxWidth: 720 }}>
          <div className="success" role="status">
            <h2 className="serif" style={{ margin: "0 0 8px" }}>Pilot request received.</h2>
            <p style={{ margin: "0 0 8px" }}>
              Reference: <strong>{ref}</strong>. We will reply to <strong>{email}</strong> within
              one business day to confirm your free 7-day pilot setup. No payment is taken
              for the pilot.
            </p>
            <p className="small muted" style={{ margin: 0 }}>
              Keep your reference handy. If you do not hear back within one business day,
              email us with the reference and we will follow up.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="pilot">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Free 7-day pilot</span>
          <h2 className="serif">Request your pilot. See real bookings in 7 days.</h2>
          <p>
            Tell us about your practice. We reply within one business day to confirm
            setup. No card required. Month-to-month after the pilot.
          </p>
        </div>

        <form className="card" onSubmit={onSubmit} noValidate>
          <div className="form-grid">
            <div>
              <label htmlFor="clinicName" style={{ fontWeight: 700, fontSize: 14 }}>Clinic name *</label>
              <input id="clinicName" className="input" value={clinicName} onChange={(e) => setClinicName(e.target.value)} autoComplete="organization" />
              {errors.clinicName ? <p className="error">{errors.clinicName}</p> : null}
            </div>
            <div>
              <label htmlFor="contactName" style={{ fontWeight: 700, fontSize: 14 }}>Your name *</label>
              <input id="contactName" className="input" value={contactName} onChange={(e) => setContactName(e.target.value)} autoComplete="name" />
              {errors.contactName ? <p className="error">{errors.contactName}</p> : null}
            </div>
            <div>
              <label htmlFor="email" style={{ fontWeight: 700, fontSize: 14 }}>Work email *</label>
              <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              {errors.email ? <p className="error">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="phone" style={{ fontWeight: 700, fontSize: 14 }}>Phone *</label>
              <input id="phone" className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
              {errors.phone ? <p className="error">{errors.phone}</p> : null}
            </div>
            <div>
              <label htmlFor="city" style={{ fontWeight: 700, fontSize: 14 }}>City *</label>
              <input id="city" className="input" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
              {errors.city ? <p className="error">{errors.city}</p> : null}
            </div>
            <div>
              <label htmlFor="state" style={{ fontWeight: 700, fontSize: 14 }}>State *</label>
              <input id="state" className="input" value={state} onChange={(e) => setState(e.target.value)} autoComplete="address-level1" placeholder="e.g. TX" />
              {errors.state ? <p className="error">{errors.state}</p> : null}
            </div>
            <div>
              <label htmlFor="monthly" style={{ fontWeight: 700, fontSize: 14 }}>Monthly enquiries (estimate)</label>
              <select id="monthly" className="input" value={monthlyEnquiries} onChange={(e) => setMonthlyEnquiries(e.target.value)}>
                <option>Under 100</option>
                <option>100–300</option>
                <option>300–600</option>
                <option>600+</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div>
              <label htmlFor="plan" style={{ fontWeight: 700, fontSize: 14 }}>Plan you are considering</label>
              <select id="plan" className="input" value={plan} onChange={(e) => setPlan(e.target.value)}>
                <option>Starter — $497/mo</option>
                <option>Growth — $997/mo</option>
                <option>Premium — $1,497/mo</option>
                <option>Not sure — advise me</option>
              </select>
            </div>
            <div className="full">
              <span style={{ fontWeight: 700, fontSize: 14 }}>Which channels do you want covered?</span>
              <div className="checks" style={{ marginTop: 8 }}>
                {CHANNELS.map((c) => (
                  <label key={c}>
                    <input type="checkbox" checked={channels.includes(c)} onChange={() => toggleChannel(c)} />
                    {c}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="start" style={{ fontWeight: 700, fontSize: 14 }}>Preferred pilot start</label>
              <input id="start" className="input" type="date" value={preferredStart} onChange={(e) => setPreferredStart(e.target.value)} />
            </div>
            <div>
              <label htmlFor="notes" style={{ fontWeight: 700, fontSize: 14 }}>Anything we should know?</label>
              <textarea id="notes" className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Hours, providers, calendar system, current pain points…" />
            </div>
          </div>

          {serverError ? <p className="error" role="alert">{serverError}</p> : null}

          <button className="btn btn-primary btn-block" type="submit" disabled={status === "sending"} style={{ marginTop: 16 }}>
            {status === "sending" ? "Sending request…" : "Request free 7-day pilot"}
          </button>
          <p className="small muted" style={{ textAlign: "center", margin: "10px 0 0" }}>
            No card required. We reply within one business day. Your details are
            used only to set up your pilot.
          </p>
        </form>
      </div>
    </section>
  );
}
