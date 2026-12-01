export default function EnquiryLoss() {
  return (
    <section className="section" id="lost" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Where clinics lose enquiries</span>
          <h2 className="serif">The enquiry arrives when your front desk cannot answer.</h2>
          <p>
            Patients do not wait. If nobody picks up or replies quickly, they call
            the next clinic on the list. The pattern below is what most independent
            practices describe: the busiest enquiry times overlap with the times
            the front desk is with a patient, on lunch, or already closed.
          </p>
        </div>

        <div className="grid-3">
          <article className="card">
            <div className="num" aria-hidden="true">1</div>
            <h3>Lunch hour</h3>
            <p>
              The front desk is covering check-in, billing, and the phones at once.
              A web form or missed call sits until someone is free — by then the
              patient has moved on.
            </p>
            <ul>
              <li>Missed call → no text-back</li>
              <li>Web form → sits in an inbox</li>
              <li>Patient books elsewhere</li>
            </ul>
          </article>
          <article className="card">
            <div className="num" aria-hidden="true">2</div>
            <h3>Evenings</h3>
            <p>
              After work is when many people search for a dentist. Your office is
              closed, but the enquiry is not. Without coverage, the first reply
              comes the next morning.
            </p>
            <ul>
              <li>Facebook / Instagram DMs unanswered</li>
              <li>Texts wait until morning</li>
              <li>Morning inbox is already full</li>
            </ul>
          </article>
          <article className="card">
            <div className="num" aria-hidden="true">3</div>
            <h3>Weekends</h3>
            <p>
              Saturday and Sunday enquiries pile up. The patient who asked on
              Saturday rarely wants to wait until Monday to hear back.
            </p>
            <ul>
              <li>Forms submitted, no confirmation</li>
              <li>Tooth pain waits for Monday</li>
              <li>Competitor answers first</li>
            </ul>
          </article>
        </div>

        <div style={{ marginTop: 14 }} className="day-chart" aria-label="Illustrative enquiry pattern by time of day">
          <strong>When enquiries typically arrive vs. when the front desk is free</strong>
          <p className="small muted" style={{ margin: "6px 0 0" }}>
            Illustrative pattern only — not a statistic. Your own pattern will
            depend on your hours, location, and marketing. Chairfill covers all
            three gaps automatically.
          </p>
          <div className="bars" role="img" aria-label="Bar chart showing enquiry peaks at lunch, evening, and weekend compared with front desk availability">
            <div className="bar-col"><span className="bar-val">Low</span><div className="bar dim" style={{ height: "28%" }} /><span className="bar-label">Morning</span></div>
            <div className="bar-col"><span className="bar-val">Peak</span><div className="bar" style={{ height: "92%" }} /><span className="bar-label">Lunch</span></div>
            <div className="bar-col"><span className="bar-val">Steady</span><div className="bar" style={{ height: "55%" }} /><span className="bar-label">Afternoon</span></div>
            <div className="bar-col"><span className="bar-val">Peak</span><div className="bar" style={{ height: "88%" }} /><span className="bar-label">Evening</span></div>
            <div className="bar-col"><span className="bar-val">Peak</span><div className="bar" style={{ height: "80%" }} /><span className="bar-label">Weekend</span></div>
            <div className="bar-col"><span className="bar-val">Low</span><div className="bar dim" style={{ height: "22%" }} /><span className="bar-label">Overnight</span></div>
            <div className="bar-col"><span className="bar-val">Covered</span><div className="bar" style={{ height: "100%", background: "var(--gold)" }} /><span className="bar-label">Chairfill</span></div>
          </div>
          <div className="legend">
            <span><i style={{ background: "var(--teal)" }} /> Enquiry volume (illustrative)</span>
            <span><i style={{ background: "var(--paper-2)" }} /> Front desk busy / closed</span>
            <span><i style={{ background: "var(--gold)" }} /> Chairfill coverage</span>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>
            Chairfill answers in under 60 seconds in every window — including when
            your team is with a patient or off for the day.
          </p>
        </div>
      </div>
    </section>
  );
}
