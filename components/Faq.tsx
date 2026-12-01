const FAQS = [
  {
    q: "How fast does Chairfill actually reply?",
    a: "Chairfill is designed to reply within 60 seconds of an enquiry arriving — including missed calls, web forms, texts, Facebook and Instagram messages. If a patient needs a human, it hands off immediately with the full transcript.",
  },
  {
    q: "Does it replace my front desk?",
    a: "No. It covers the gaps your front desk cannot — lunch, evenings, weekends, and when your team is with a patient. Your team keeps control of the inbox, can take over any chat, and sees every booking. Most practices use it to stop losing enquiries, not to cut staff.",
  },
  {
    q: "What if the patient needs clinical advice?",
    a: "Chairfill does not diagnose or quote treatment. For pain, swelling, or urgent concerns it prioritizes an urgent visit and alerts your team. Clinical decisions stay with your clinicians.",
  },
  {
    q: "How long does setup take?",
    a: "Setup for a single location is typically completed within a few business days: connect channels, confirm hours and services, connect your calendar, and review sample replies together. The 7-day pilot runs on your real channels so you can judge real bookings.",
  },
  {
    q: "What does the free 7-day pilot include?",
    a: "One location, real enquiries, real bookings, reminders, and a front-desk inbox for 7 days. No card is taken. At the end you choose a month-to-month plan or stop — pilot data is deleted if you do not continue.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. All paid plans are month-to-month with no long-term contract. Cancel from your account or by email, and export your data before you go.",
  },
  {
    q: "Is my patient data used to train AI?",
    a: "No. Patient data is never sold and never used to train models for other clinics. Chairfill collects only the minimum needed to answer and book, encrypts data in transit and at rest, and offers a Business Associate Agreement on paid plans.",
  },
  {
    q: "What if Chairfill gets something wrong?",
    a: "Every conversation is logged and visible to your team. You can pause automation, correct replies, and take over instantly. During the pilot we review replies with you so the tone and answers match your practice before you pay anything.",
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="section-head">
          <span className="kicker">FAQ</span>
          <h2 className="serif">Straight answers, no hype.</h2>
          <p>What owner dentists and office managers ask us most before the pilot.</p>
        </div>
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}<span aria-hidden="true">+</span></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
