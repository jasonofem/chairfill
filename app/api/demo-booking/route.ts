import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

type BookingBody = {
  patientName?: string;
  phone?: string;
  service?: string;
  slotLabel?: string;
  slotIso?: string;
  channel?: string;
};

async function appendRecord(record: Record<string, unknown>) {
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "demo-bookings.json");
    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // Filesystem may be read-only in serverless; booking is still confirmed.
  }
}

export async function POST(req: NextRequest) {
  let body: BookingBody;
  try {
    body = (await req.json()) as BookingBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const patientName = (body.patientName ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const service = (body.service ?? "").trim();
  const slotLabel = (body.slotLabel ?? "").trim();

  if (patientName.length < 2) {
    return NextResponse.json({ ok: false, error: "Patient name is required." }, { status: 422 });
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ ok: false, error: "A valid phone number is required." }, { status: 422 });
  }
  if (!service || !slotLabel) {
    return NextResponse.json({ ok: false, error: "Service and slot are required." }, { status: 422 });
  }

  const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`;
  const record = {
    bookingId,
    patientName,
    phone,
    service,
    slotLabel,
    slotIso: (body.slotIso ?? "").trim(),
    channel: (body.channel ?? "Web chat (demo)").trim(),
    status: "Booked",
    createdAt: new Date().toISOString(),
    fictional: true,
  };

  await appendRecord(record);

  return NextResponse.json({
    ok: true,
    bookingId,
    status: "Booked",
    confirmation:
      "Confirmation text sent. Reminder scheduled for 24 hours before the appointment.",
    record,
  });
}
