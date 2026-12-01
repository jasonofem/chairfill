export default function Trust() {
  return (
    <section className="section" id="trust">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Patient data &amp; trust</span>
          <h2 className="serif">Patient trust is the whole business.</h2>
          <p>
            Chairfill handles appointment and contact details — not clinical
            records. It is built to support HIPAA requirements for the data it
            touches, with a Business Associate Agreement available on paid plans.
          </p>
        </div>

        <div className="grid-3">
          <article className="card">
            <h3>Minimum necessary data</h3>
            <p>
              Chairfill collects only what is needed to answer and book: name,
              phone, requested service, and appointment time. It does not pull
              charts, X-rays, or clinical notes.
            </p>
          </article>
          <article className="card">
            <h3>Encrypted and access-controlled</h3>
            <p>
              Messages and bookings are encrypted in transit and at rest. Access
              is limited to your authorized team members, with audit logs for
              who viewed or changed what.
            </p>
          </article>
          <article className="card">
            <h3>No sale, no training on your data</h3>
            <p>
              Patient data is never sold and never used to train AI models for
              other clinics. Your conversations stay yours.
            </p>
          </article>
          <article className="card">
            <h3>Export and delete on request</h3>
            <p>
              Export your conversations and bookings anytime. On cancellation,
              data is deleted according to the retention schedule in your
              agreement.
            </p>
          </article>
          <article className="card">
            <h3>Human in control</h3>
            <p>
              Your team can pause automation, take over any conversation, and
              approve messages. Chairfill never blocks a patient from reaching
              a person.
            </p>
          </article>
          <article className="card">
            <h3>Transparent pilot handling</h3>
            <p>
              Pilot data is handled under the same protections. If you do not
              continue, pilot data is deleted and nothing is retained for
              marketing.
            </p>
          </article>
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <h3>Questions to ask us before you sign</h3>
          <p>
            Ask for the current security overview, the BAA, the data retention
            schedule, and a sample export. If we cannot answer clearly, do not
            sign — with us or anyone else. We would rather earn the pilot than
            rush you.
          </p>
        </div>
      </div>
    </section>
  );
}
