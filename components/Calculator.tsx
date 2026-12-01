"use client";

import { useMemo, useState } from "react";

const PLANS = [
  { id: "starter", label: "Starter", price: 497 },
  { id: "growth", label: "Growth", price: 997 },
  { id: "premium", label: "Premium", price: 1497 },
] as const;

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function Calculator() {
  const [enquiries, setEnquiries] = useState(240);
  const [slowPct, setSlowPct] = useState(35);
  const [bookingRate, setBookingRate] = useState(28);
  const [patientValue, setPatientValue] = useState(850);
  const [planId, setPlanId] = useState<(typeof PLANS)[number]["id"]>("growth");

  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[1];

  const calc = useMemo(() => {
    const slow = Math.round((enquiries * slowPct) / 100);
    const lostBookings = Math.round(slow * (bookingRate / 100));
    const recoveredValue = lostBookings * patientValue;
    const net = recoveredValue - plan.price;
    const breakEven = patientValue > 0 ? Math.ceil(plan.price / patientValue) : 0;
    const pctOfPlan = plan.price > 0 ? Math.min(100, Math.round((recoveredValue / plan.price) * 100)) : 0;
    return { slow, lostBookings, recoveredValue, net, breakEven, pctOfPlan };
  }, [enquiries, slowPct, bookingRate, patientValue, plan.price]);

  return (
    <section className="section" id="calculator">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">ROI calculator</span>
          <h2 className="serif">What are slow replies costing your chairs?</h2>
          <p>
            Enter your own numbers. The model assumes that enquiries answered too
            slowly would have booked at your prompt-answer booking rate if they
            had been answered within 60 seconds. It is an estimate to test — not
            a guarantee.
          </p>
        </div>

        <div className="calc-shell">
          <div className="card">
            <div className="field">
              <label htmlFor="enq">
                Monthly enquiries (all channels)
                <output>{enquiries}</output>
              </label>
              <input
                id="enq"
                type="range"
                min={20}
                max={2000}
                step={10}
                value={enquiries}
                onChange={(e) => setEnquiries(Number(e.target.value))}
              />
              <p className="hint">Calls, forms, texts, Facebook and Instagram messages combined. Example starting value — replace with yours.</p>
            </div>

            <div className="field">
              <label htmlFor="slow">
                % answered too slowly
                <output>{slowPct}%</output>
              </label>
              <input
                id="slow"
                type="range"
                min={0}
                max={90}
                step={1}
                value={slowPct}
                onChange={(e) => setSlowPct(Number(e.target.value))}
              />
              <p className="hint">Share that wait until lunch, evening, or the next day — or never get a reply.</p>
            </div>

            <div className="field">
              <label htmlFor="rate">
                Booking rate if answered promptly
                <output>{bookingRate}%</output>
              </label>
              <input
                id="rate"
                type="range"
                min={5}
                max={80}
                step={1}
                value={bookingRate}
                onChange={(e) => setBookingRate(Number(e.target.value))}
              />
              <p className="hint">Of promptly answered enquiries, how many book? Use your best estimate.</p>
            </div>

            <div className="field">
              <label htmlFor="value">Average new-patient value (USD)</label>
              <input
                id="value"
                type="number"
                min={50}
                max={10000}
                step={10}
                value={patientValue}
                onChange={(e) => setPatientValue(Math.max(0, Number(e.target.value) || 0))}
              />
              <p className="hint">First-visit value or first-year value — be consistent. Example only.</p>
            </div>

            <div className="field">
              <label>Compare with plan</label>
              <div className="seg" role="group" aria-label="Choose plan to compare">
                {PLANS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={planId === p.id}
                    onClick={() => setPlanId(p.id)}
                  >
                    {p.label}
                    <br />
                    {money(p.price)}/mo
                  </button>
                ))}
              </div>
              <p className="hint">All plans are month-to-month with a free 7-day pilot.</p>
            </div>
          </div>

          <div className="card" aria-live="polite">
            <span className="kicker">Estimated monthly impact</span>
            <p className="result-big" style={{ margin: "10px 0 4px" }}>{money(calc.recoveredValue)}</p>
            <p className="muted" style={{ margin: 0 }}>
              in recovered new-patient value per month, vs. {money(plan.price)}/mo for {plan.label}.
            </p>
            <div className="progress" aria-hidden="true"><i style={{ width: `${calc.pctOfPlan}%` }} /></div>
            <p className="small muted" style={{ margin: "8px 0 0" }}>
              {calc.recoveredValue >= plan.price
                ? `Recovered value covers the plan about ${calc.pctOfPlan}% — net ${money(calc.net)} after the plan.`
                : `Recovered value is ${calc.pctOfPlan}% of the plan price. Net ${money(calc.net)} after the plan at these inputs.`}
            </p>

            <div className="result-grid">
              <div className="result-cell">
                <small>Enquiries answered too slowly</small>
                <strong>{calc.slow} / mo</strong>
              </div>
              <div className="result-cell">
                <small>Bookings lost to slow replies</small>
                <strong>{calc.lostBookings} / mo</strong>
              </div>
              <div className="result-cell">
                <small>Bookings needed to break even</small>
                <strong>{calc.breakEven} / mo</strong>
              </div>
              <div className="result-cell">
                <small>Net after plan</small>
                <strong>{money(calc.net)} / mo</strong>
              </div>
            </div>

            <hr className="hr" />
            <p className="small muted" style={{ margin: 0 }}>
              How this is calculated: slow enquiries = monthly enquiries × % too
              slow. Lost bookings = slow enquiries × booking rate. Recovered value
              = lost bookings × average new-patient value. Break-even bookings =
              plan price ÷ patient value. Actual results depend on your enquiry
              mix and how many slow enquiries you recover. Try the pilot to measure
              your own numbers.
            </p>
            <div style={{ marginTop: 16 }}>
              <a className="btn btn-primary btn-block" href="#pilot">
                Test it with a free 7-day pilot
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
