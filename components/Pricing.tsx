const TIERS = [
  {
    name: "Starter",
    price: 497,
    tagline: "For a single-location practice getting started.",
    features: [
      "1 location",
      "Missed-call text-back + web chat",
      "Website form replies",
      "Booking + confirmation texts",
      "24-hour reminders",
      "Front-desk inbox",
      "Email support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: 997,
    tagline: "For practices that live on Facebook, Instagram, and texts.",
    features: [
      "Everything in Starter",
      "Facebook + Instagram DMs",
      "Text message conversations",
      "No-show follow-up sequences",
      "After-hours + weekend coverage",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: 1497,
    tagline: "For multi-provider practices that want it handled.",
    features: [
      "Everything in Growth",
      "Multi-provider calendars",
      "Custom recall campaigns",
      "Dedicated onboarding",
      "Phone support",
      "Quarterly performance review",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="section" id="pricing" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Pricing</span>
          <h2 className="serif">One recovered booking can cover the month.</h2>
          <p>
            Month-to-month. No long-term contract. Every plan starts with a free
            7-day pilot on your real channels — you only continue if it books
            patients.
          </p>
        </div>

        <div className="price-grid">
          {TIERS.map((t) => (
            <article key={t.name} className={`card price-card ${t.featured ? "featured" : ""}`}>
              {t.featured ? <span className="pill" style={{ alignSelf: "flex-start" }}><span className="dot" /> Most chosen</span> : null}
              <h3 style={{ marginTop: t.featured ? 12 : 0 }}>{t.name}</h3>
              <p>{t.tagline}</p>
              <p className="price" style={{ margin: "14px 0 4px" }}>
                ${t.price.toLocaleString("en-US")}
                <small> / month</small>
              </p>
              <p className="small muted" style={{ margin: 0 }}>Month-to-month · Cancel anytime</p>
              <ul className="check">
                {t.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a className={`btn ${t.featured ? "btn-primary" : "btn-secondary"} btn-block`} href="#pilot">
                Start free pilot — {t.name}
              </a>
            </article>
          ))}
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <h3>What the 7-day pilot includes</h3>
          <p>
            We connect one location, your real hours and services, and your
            calendar. Chairfill answers real enquiries for 7 days. You review
            every booking and conversation. At the end, you decide — continue
            month-to-month or stop. No card is taken for the pilot.
          </p>
          <div className="badge-row">
            <span className="pill">Free 7-day pilot</span>
            <span className="pill">No card required</span>
            <span className="pill">Month-to-month</span>
            <span className="pill">Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
