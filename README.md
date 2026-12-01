# Chairfill

Chairfill answers every patient enquiry (missed calls, web forms, texts, Facebook and Instagram messages) for independent dental clinics within 60 seconds, books the appointment, sends reminders and follows up on no-shows.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Backend

- `GET /api/health` — service health check
- `POST /api/pilot` — pilot request form. Validates clinic/contact details and returns a reference ID. Records are appended to `data/pilot-requests.json` when the filesystem is writable (gitignored).
- `POST /api/demo-booking` — demo booking from the interactive chat. Validates patient name/phone/service/slot and returns a booking ID. Records are appended to `data/demo-bookings.json` when writable. Demo bookings are fictional.

## Interactive demo

The live demo on the homepage chats with a fictional clinic (Maple Street Dental), collects name/phone, offers real next-open slots generated from today, and posts the booking to `/api/demo-booking`. The front-desk panel updates live. No real patient data is used.

## ROI calculator

Client-side model with explicit assumptions: slow enquiries = monthly enquiries × % too slow; lost bookings = slow × booking rate; recovered value = lost bookings × average new-patient value; break-even = plan price ÷ patient value. Defaults are example inputs, not statistics.

## Pricing

Starter $497/mo, Growth $997/mo, Premium $1,497/mo. Month-to-month with a free 7-day pilot.
