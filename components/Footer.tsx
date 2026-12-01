export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between" }}>
          <div style={{ maxWidth: 420 }}>
            <strong style={{ color: "var(--ink)", fontSize: 18 }}>Chairfill</strong>
            <p style={{ margin: "8px 0 0" }}>
              Every patient enquiry answered in 60 seconds. Booked, reminded,
              and followed up — so independent dental clinics fill chairs
              without adding headcount.
            </p>
          </div>
          <nav aria-label="Footer" style={{ display: "grid", gap: 6 }}>
            <a href="#lost">Where enquiries are lost</a>
            <a href="#how">How it works</a>
            <a href="#demo">Live demo</a>
            <a href="#calculator">ROI calculator</a>
            <a href="#pricing">Pricing</a>
            <a href="#trust">Trust</a>
            <a href="#faq">FAQ</a>
            <a href="#pilot">Free 7-day pilot</a>
          </nav>
          <div style={{ maxWidth: 320 }}>
            <strong style={{ color: "var(--ink)" }}>Good to know</strong>
            <p style={{ margin: "8px 0 0" }}>
              Demo clinic and bookings on this page are fictional. No real
              patient data is shown. Pricing is month-to-month after a free
              7-day pilot.
            </p>
          </div>
        </div>
        <hr className="hr" />
        <p style={{ margin: 0 }} className="small">
          © {new Date().getFullYear()} Chairfill. Built for independent dental
          practices in the US.
        </p>
      </div>
    </footer>
  );
}
