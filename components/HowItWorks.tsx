export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">How it works</span>
          <h2 className="serif">From first message to booked chair — without adding headcount.</h2>
          <p>
            Connect your channels once. Chairfill handles the conversation and the
            booking, and your team approves or takes over whenever you want.
          </p>
        </div>

        <div className="grid-3">
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <h3>1. Connect every channel</h3>
            <p>Missed calls, web forms, texts, Facebook and Instagram messages flow into one inbox.</p>
            <ul>
              <li>Missed-call text-back</li>
              <li>Website form replies</li>
              <li>Text, Facebook, Instagram DMs</li>
            </ul>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
            </div>
            <h3>2. Chairfill answers in 60 seconds</h3>
            <p>It greets the patient, answers hours, location, insurance, and service questions in your voice.</p>
            <ul>
              <li>Uses your hours, services, and policies</li>
              <li>Urgent pain triaged first</li>
              <li>Hands off to a human on request</li>
            </ul>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" /><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <h3>3. It books the appointment</h3>
            <p>It offers real open slots from your calendar and confirms by text and email.</p>
            <ul>
              <li>Real availability, not guesswork</li>
              <li>Confirmation + directions</li>
              <li>Front desk sees it instantly</li>
            </ul>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>4. Reminders reduce no-shows</h3>
            <p>Automatic reminders before the visit, with easy reschedule by reply.</p>
            <ul>
              <li>24-hour reminder</li>
              <li>“Reply C to confirm”</li>
              <li>Reschedule without calling</li>
            </ul>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>5. No-shows get followed up</h3>
            <p>If a patient misses, Chairfill follows up the same day to rebook.</p>
            <ul>
              <li>Same-day rebook message</li>
              <li>Second follow-up if needed</li>
              <li>Chair stays filled</li>
            </ul>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
            </div>
            <h3>6. Front desk stays in control</h3>
            <p>Every conversation, booking, and handoff is visible. Pause or take over anytime.</p>
            <ul>
              <li>One inbox for all channels</li>
              <li>Full transcript per patient</li>
              <li>Take over with one tap</li>
            </ul>
          </article>
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <h3>What Chairfill does not do</h3>
          <p>
            It does not diagnose, quote treatment prices it cannot confirm, or
            replace your clinical judgment. It answers the administrative questions
            patients ask first — hours, location, insurance, availability — and
            books the visit so your team can focus on care.
          </p>
        </div>
      </div>
    </section>
  );
}
