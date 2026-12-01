export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">For independent dental clinics</span>
          <h1 className="serif">
            Every patient enquiry answered in <em>60 seconds</em>. Every chair filled.
          </h1>
          <p className="lede">
            Chairfill answers missed calls, web forms, texts, Facebook and Instagram
            messages for your practice — books the appointment, sends reminders, and
            follows up on no-shows. Your front desk sees everything in one place.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#pilot">
              Start your free 7-day pilot
            </a>
            <a className="btn btn-secondary" href="#demo">
              Try the live demo
            </a>
          </div>
          <div className="hero-note" aria-label="Pilot details">
            <span>Free 7-day pilot</span>
            <span>No card required</span>
            <span>Month-to-month after that</span>
            <span>Cancel anytime</span>
          </div>
          <p className="small muted" style={{ marginTop: 16 }}>
            Built for owner dentists and office managers who want booked patients,
            not another dashboard to babysit. If a patient needs a human, Chairfill
            hands the conversation to your team with full context.
          </p>
        </div>

        <div aria-label="What the front desk sees — example">
          <div className="slip">
            <div className="slip-head">
              <strong>Front desk — today</strong>
              <span className="pill"><span className="dot" /> All channels</span>
            </div>
            <div className="slip-body">
              <dl className="kv">
                <dt>New enquiries answered</dt><dd>Within 60 seconds</dd>
                <dt>Missed calls</dt><dd>Texted back automatically</dd>
                <dt>Web forms</dt><dd>Replied + booked</dd>
                <dt>Facebook / Instagram</dt><dd>Answered in inbox</dd>
                <dt>Reminders</dt><dd>Sent 24h before</dd>
                <dt>No-shows</dt><dd>Followed up same day</dd>
              </dl>
              <ul className="timeline">
                <li>
                  <span className="t">12:04</span>
                  <span>Missed call → text sent: “We missed you — tap to book.”<small>Patient booked Tue 10:30 AM</small></span>
                </li>
                <li>
                  <span className="t">18:42</span>
                  <span>Instagram DM answered: hours + insurance, then booked.<small>Confirmation text sent</small></span>
                </li>
                <li>
                  <span className="t">09:15</span>
                  <span>No-show follow-up sent: “Want to rebook?”<small>Patient rebooked for Thu</small></span>
                </li>
              </ul>
              <p className="small muted" style={{ margin: "12px 0 0" }}>
                Illustrative front-desk view. Your real schedule, providers, and
                services are connected during setup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
