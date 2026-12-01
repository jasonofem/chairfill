export type Slot = {
  id: string;
  label: string;
  iso: string;
};

export type DemoContext = {
  stage: "greet" | "need" | "collect_name" | "collect_phone" | "offer_slots" | "done";
  service: string;
  name: string;
  phone: string;
};

export const initialContext: DemoContext = {
  stage: "greet",
  service: "",
  name: "",
  phone: "",
};

export function makeSlots(): Slot[] {
  const slots: Slot[] = [];
  const now = new Date();
  let dayOffset = 1;
  let guard = 0;
  while (slots.length < 3 && guard < 14) {
    guard += 1;
    const d = new Date(now);
    d.setDate(now.getDate() + dayOffset);
    dayOffset += 1;
    // Skip Sundays (fictional clinic closed)
    if (d.getDay() === 0) continue;
    const times = ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"];
    const time = times[slots.length % times.length];
    const [t, ap] = time.split(" ");
    const [hStr, mStr] = t.split(":");
    let h = parseInt(hStr, 10);
    if (ap === "PM" && h !== 12) h += 12;
    if (ap === "AM" && h === 12) h = 0;
    d.setHours(h, parseInt(mStr, 10), 0, 0);
    const label = d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }) + ` at ${time}`;
    slots.push({ id: `slot-${slots.length + 1}`, label, iso: d.toISOString() });
  }
  return slots;
}

export function greeting(): string {
  return [
    "Hello, this is the front desk at Maple Street Dental (demo clinic).",
    "I can answer questions and book an appointment right here — usually within a minute.",
    "What can I help you with today?",
  ].join("\n");
}

function includesAny(text: string, words: string[]) {
  return words.some((w) => text.includes(w));
}

export function getBotReply(
  rawInput: string,
  ctx: DemoContext
): { reply: string; ctx: DemoContext; quick: string[]; slots?: Slot[] } {
  const input = rawInput.trim();
  const lower = input.toLowerCase();

  // Booking flow: collect name
  if (ctx.stage === "collect_name") {
    if (input.length < 2) {
      return {
        reply: "Could you share your full name so I can put the appointment under the right name?",
        ctx,
        quick: [],
      };
    }
    const next: DemoContext = { ...ctx, name: input, stage: "collect_phone" };
    return {
      reply: `Thanks, ${input.split(" ")[0]}. What is the best mobile number for your confirmation text?`,
      ctx: next,
      quick: [],
    };
  }

  // Booking flow: collect phone
  if (ctx.stage === "collect_phone") {
    const digits = input.replace(/\D/g, "");
    if (digits.length < 7) {
      return {
        reply: "That number looks a bit short. Could you enter a 10-digit mobile number, for example 555-014-2288?",
        ctx,
        quick: [],
      };
    }
    const slots = makeSlots();
    const next: DemoContext = { ...ctx, phone: input, stage: "offer_slots" };
    return {
      reply: [
        `Perfect. Here are the next open times for ${ctx.service || "your visit"}:`,
        "Tap one to book it. I will hold it while you choose.",
      ].join("\n"),
      ctx: next,
      quick: [],
      slots,
    };
  }

  // After booking, allow new questions
  if (ctx.stage === "done") {
    if (includesAny(lower, ["thank", "great", "perfect", "awesome"])) {
      return {
        reply: "You are welcome. If anything changes, just reply here and I will update your appointment. Have a good day.",
        ctx,
        quick: ["Book another visit", "Check opening hours", "Talk to a person"],
      };
    }
    // fall through to general handling below
  }

  // Urgent / pain
  if (
    includesAny(lower, [
      "pain", "hurt", "ache", "emergency", "broken", "chipped", "swollen", "swelling",
      "bleeding", "knocked", "cracked", "sensitive", "throbbing",
    ])
  ) {
    const next: DemoContext = { ...ctx, service: "Urgent visit (tooth pain)", stage: "collect_name" };
    return {
      reply: [
        "I am sorry you are dealing with that. For pain, swelling, or a broken tooth, we prioritize same-day urgent slots when available.",
        "I can book you in now and alert the clinical team. May I have your full name to start?",
      ].join("\n"),
      ctx: next,
      quick: [],
    };
  }

  // Hours
  if (includesAny(lower, ["hour", "open", "close", "when are you", "saturday", "sunday", "weekend"])) {
    return {
      reply: [
        "Our demo hours are:",
        "Mon–Thu: 8:00 AM – 5:00 PM",
        "Fri: 8:00 AM – 2:00 PM",
        "Sat–Sun: Closed (messages are still answered and booked for the next open day)",
        "Would you like me to book a time?",
      ].join("\n"),
      ctx: { ...ctx, stage: "need" },
      quick: ["Book a cleaning", "Book an urgent visit", "Insurance question"],
    };
  }

  // Location
  if (includesAny(lower, ["where", "address", "location", "parking", "directions", "map"])) {
    return {
      reply: [
        "Maple Street Dental (demo address): 214 Maple Street, Suite 3.",
        "Free parking is behind the building. The entrance is on Maple Street.",
        "Can I book you in?",
      ].join("\n"),
      ctx: { ...ctx, stage: "need" },
      quick: ["Book a cleaning", "Check opening hours"],
    };
  }

  // Insurance / cost
  if (includesAny(lower, ["insurance", "cost", "price", "pay", "coverage", "in-network", "how much"])) {
    return {
      reply: [
        "We work with most PPO plans and confirm your coverage before any treatment, so there are no surprises.",
        "If you are uninsured, we will give you a written estimate at your visit.",
        "Would you like to book an exam so we can check coverage first?",
      ].join("\n"),
      ctx: { ...ctx, stage: "need" },
      quick: ["Book a cleaning & exam", "Book an urgent visit"],
    };
  }

  // Human handoff
  if (includesAny(lower, ["human", "person", "call me", "talk to", "receptionist", "staff"])) {
    return {
      reply: [
        "Of course. I have flagged this chat for a team member to review.",
        "For anything urgent, you can also call the office directly. I will keep your place in line here and follow up by text.",
        "Is there anything else I can book for you in the meantime?",
      ].join("\n"),
      ctx: { ...ctx, stage: "need" },
      quick: ["Book a cleaning", "Check opening hours"],
    };
  }

  // Cleaning / exam
  if (includesAny(lower, ["clean", "checkup", "check-up", "exam", "hygiene", "recall"])) {
    const next: DemoContext = { ...ctx, service: "Cleaning & exam", stage: "collect_name" };
    return {
      reply: [
        "I can book a cleaning and exam for you.",
        "May I have your full name to start?",
      ].join("\n"),
      ctx: next,
      quick: [],
    };
  }

  // Other services
  const serviceMap: Array<[string[], string]> = [
    [["whiten", "bleach"], "Teeth whitening consult"],
    [["implant"], "Implant consult"],
    [["brace", "invisalign", "aligner"], "Orthodontic consult"],
    [["crown"], "Crown consult"],
    [["filling", "cavity"], "Filling visit"],
    [["extract", "wisdom", "tooth out"], "Extraction consult"],
    [["root canal"], "Root canal consult"],
    [["veneer"], "Veneer consult"],
    [["denture"], "Denture consult"],
    [["kid", "child", "son", "daughter"], "New patient visit"],
  ];
  for (const [keys, label] of serviceMap) {
    if (includesAny(lower, keys)) {
      const next: DemoContext = { ...ctx, service: label, stage: "collect_name" };
      return {
        reply: [
          `I can book a ${label.toLowerCase()} for you.`,
          "May I have your full name to start?",
        ].join("\n"),
        ctx: next,
        quick: [],
      };
    }
  }

  // Booking intent
  if (includesAny(lower, ["book", "appointment", "schedule", "available", "slot", "see", "visit", "new patient"])) {
    const next: DemoContext = { ...ctx, service: ctx.service || "New patient visit", stage: "collect_name" };
    return {
      reply: [
        "Happy to book you in. May I have your full name to start?",
      ].join("\n"),
      ctx: next,
      quick: [],
    };
  }

  // Thanks
  if (includesAny(lower, ["thank", "thanks", "great", "perfect"])) {
    return {
      reply: "You are welcome. Is there anything else I can help with — booking, hours, or insurance?",
      ctx: { ...ctx, stage: "need" },
      quick: ["Book a cleaning", "Check opening hours", "Insurance question"],
    };
  }

  // Default
  return {
    reply: [
      "I can help with booking, opening hours, directions, and insurance questions.",
      "If you tell me what you need — for example, “book a cleaning” or “I have tooth pain” — I will take it from there.",
    ].join("\n"),
    ctx: { ...ctx, stage: "need" },
    quick: ["Book a cleaning", "I have tooth pain", "Check opening hours", "Insurance question"],
  };
}
