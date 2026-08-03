import type { ScenarioStep } from '../types'

/**
 * The demo timeline. `at` is in real seconds after pressing Start.
 * The story clock runs 4x faster than real time, so the ~6 minute
 * check-in rush plays out in 90 real seconds.
 */

export const STORY_CLOCK_START_MINUTES = 21 * 60 + 26 // 21:26
export const STORY_SPEED = 4 // 1 real second = 4 story seconds
export const RECEPTION_FREE_AT = 90 // real seconds

export const STAFF_NAME = 'Sarah'

export const SCENARIO: ScenarioStep[] = [
  { at: 1, type: 'status', teammate: 'inbox', status: 'Watching the inbox quietly' },
  { at: 1, type: 'status', teammate: 'stay', status: null },
  { at: 1, type: 'status', teammate: 'house', status: null },
  { at: 1, type: 'status', teammate: 'traveller', status: null },

  // ── Event 1: delayed flight email ────────────────────────────────
  {
    at: 3,
    type: 'incoming',
    event: {
      id: 'ev-email-delay',
      channel: 'email',
      from: 'Anna Keller',
      preview: 'Our flight has been delayed — arriving ~00:45',
      detail:
        'Hi! Our flight out of Berlin has been delayed by two hours. We\'ll probably arrive around 00:45 — is that still okay? It\'s me and my brother Lukas, booked in a twin private. Sorry for the hassle! — Anna',
    },
  },
  { at: 4, type: 'status', teammate: 'inbox', status: 'Reading email from Anna Keller' },
  { at: 7, type: 'status', teammate: 'inbox', status: 'Detected late arrival (00:45) · extracting booking details' },
  { at: 10, type: 'status', teammate: 'stay', status: 'Checking tonight\'s arrivals and the room map' },

  // ── Event 2: housekeeping fault report ───────────────────────────
  {
    at: 12,
    type: 'incoming',
    event: {
      id: 'ev-housekeeping',
      channel: 'housekeeping',
      from: 'Marta · Housekeeping',
      preview: 'Room 204 — no hot water',
      detail: 'Checked while turning the room over for tonight\'s arrivals: shower and sink both running cold. Room is empty right now but has guests due tonight.',
    },
  },
  { at: 13, type: 'status', teammate: 'house', status: 'Triaging fault report from Marta' },
  {
    at: 16,
    type: 'action',
    action: {
      id: 'act-maintenance',
      teammate: 'house',
      title: 'Maintenance job #88 raised — Room 204, no hot water',
      summary: 'High priority: the room has guests due tonight, so the on-call plumber has been notified.',
      reasoning:
        'Housekeeping reported no hot water in Room 204. Hot water failures are HIGH priority, and because guests (Anna & Lukas, ETA 00:45) are due to occupy the room within 24 hours, the on-call plumber is notified immediately. The room is blocked from new allocations until the job closes.',
      citations: [
        { docId: 'maintenance', ref: '§5.2' },
        { docId: 'housekeeping-sop', ref: '§2.1' },
        { docId: 'maintenance', ref: '§1.3' },
      ],
      requiresApproval: false,
      completionLabel: 'Job raised · plumber notified',
      category: 'maintenance',
    },
  },
  { at: 17, type: 'status', teammate: 'house', status: 'Job raised · notifying on-call plumber' },
  { at: 18, type: 'status', teammate: 'stay', status: 'Room 204 flagged — Anna & Lukas due at 00:45 · finding an alternative' },
  { at: 21, type: 'status', teammate: 'house', status: null },
  { at: 22, type: 'status', teammate: 'inbox', status: null },

  // ── Room move proposal ───────────────────────────────────────────
  {
    at: 23,
    type: 'action',
    action: {
      id: 'act-room-move',
      teammate: 'stay',
      title: 'Move Anna & Lukas: Room 204 → Room 118',
      summary: 'Their room has an active hot-water fault. Room 118 is a like-for-like twin private on the courtyard side, cleaned and ready.',
      reasoning:
        'Room 204 has an open HIGH priority maintenance ticket, so it must not receive tonight\'s arrivals. Room 118 is the same room type (twin private), already serviced, and keeps the original rate. Booking changes are guest-facing, so this needs your approval before the PMS is updated.',
      citations: [
        { docId: 'room-allocation', ref: '§1.4' },
        { docId: 'maintenance', ref: '§5.2' },
      ],
      requiresApproval: true,
      collaboration: [
        { teammate: 'inbox', step: 'Detected delayed arrival (00:45) in Anna\'s email' },
        { teammate: 'house', step: 'Flagged Room 204 — open hot-water fault' },
        { teammate: 'stay', step: 'Selected Room 118 — same type, ready, rate honoured' },
        { teammate: 'traveller', step: 'Preparing a guest-friendly heads-up email' },
      ],
      completionLabel: 'Booking updated in PMS',
      category: 'room',
    },
  },
  { at: 24, type: 'status', teammate: 'stay', status: null },
  { at: 25, type: 'status', teammate: 'traveller', status: 'Drafting a friendly reply to Anna & Lukas' },

  // ── Guest email draft ────────────────────────────────────────────
  {
    at: 29,
    type: 'action',
    action: {
      id: 'act-guest-email',
      teammate: 'traveller',
      title: 'Reply to Anna & Lukas — late arrival + room change',
      summary: 'Confirms the 00:45 arrival is fine, sends the night door code, and gives a friendly heads-up about the room move.',
      reasoning:
        'Anna notified us of a delayed arrival, which means the bed is held without penalty until 03:00 and the night door code must be sent in advance. Since the Stay Teammate is proposing a room move, the reply also gives the guests a warm heads-up so nothing surprises them at midnight.',
      citations: [
        { docId: 'late-checkin', ref: '§2.3' },
        { docId: 'late-checkin', ref: '§2.1' },
        { docId: 'room-allocation', ref: '§1.4' },
      ],
      requiresApproval: true,
      drafts: [
        {
          kind: 'email',
          to: 'anna.keller@gmail.com',
          subject: 'No stress — we\'ve got you covered tonight 🌙',
          body: 'Hey Anna! 👋\n\nThanks for the heads up — 00:45 is absolutely fine, your beds are safe and waiting. No penalty, no stress.\n\nTwo quick things for when you land:\n\n🚪 The front door locks at 23:00, so use the night code 4419# — reception is staffed all night and we\'ll be expecting you both by name.\n\n🛏 Small heads-up: we\'ve moved you to Room 118 (same twin private, one floor down) because we spotted a hot water issue in your original room. Everything will be ready before you arrive — no action needed from you 😊\n\nSafe travels, and see you tonight!\n\nSarah & the Basecamp crew',
        },
      ],
      completionLabel: 'Email sent',
      category: 'email',
    },
  },
  { at: 30, type: 'status', teammate: 'traveller', status: null },

  // ── Event 3: WhatsApp pub crawl messages ─────────────────────────
  {
    at: 32,
    type: 'incoming',
    event: {
      id: 'ev-wa-1',
      channel: 'whatsapp',
      from: 'Priya (Room 302)',
      preview: 'Hey!! are we still ok to join the pub crawl tonight?? 🍻',
    },
  },
  {
    at: 34,
    type: 'incoming',
    event: {
      id: 'ev-wa-2',
      channel: 'whatsapp',
      from: 'Jonas (Room 210)',
      preview: 'hi! what time does the pub crawl meet & where?',
    },
  },
  {
    at: 36,
    type: 'incoming',
    event: {
      id: 'ev-wa-3',
      channel: 'whatsapp',
      from: 'Sofía (arriving 21:50)',
      preview: '¡Hola! Llegamos a las 21:50, ¿todavía podemos apuntarnos al pub crawl? 🙏',
    },
  },
  { at: 37, type: 'status', teammate: 'traveller', status: 'Checking tonight\'s pub crawl · 3 guests asking' },

  // ── Weather alert ────────────────────────────────────────────────
  {
    at: 40,
    type: 'incoming',
    event: {
      id: 'ev-weather',
      channel: 'weather',
      from: 'Weather watch',
      preview: 'Heavy rain from 22:00 — 90% precipitation',
      detail: 'Pub crawl meets in the courtyard at 22:00. Rain probability crosses the 60% weather-contingency threshold.',
    },
  },

  // ── WhatsApp replies ─────────────────────────────────────────────
  {
    at: 43,
    type: 'action',
    action: {
      id: 'act-whatsapp',
      teammate: 'traveller',
      title: '3 WhatsApp replies — pub crawl tonight',
      summary: 'Priya and Jonas are confirmed; Sofía gets a reply in Spanish with the catch-up plan for her 21:50 arrival.',
      reasoning:
        'All three guests can still join: sign-ups stay open until the group departs, and late joiners are never left without a way to find the group. Sofía wrote in Spanish, so the draft keeps her language with an English translation for staff. Each reply already reflects the indoor meeting point recommendation.',
      citations: [{ docId: 'events', ref: '§3.2' }],
      requiresApproval: true,
      drafts: [
        {
          kind: 'whatsapp',
          to: 'Priya (Room 302)',
          body: 'Heyyy Priya! 🍻 Yes 100% — you\'re on the list! We\'re meeting at 22:00 and heads up, we\'re gathering in the lobby bar (rain incoming 🌧). See you there!',
        },
        {
          kind: 'whatsapp',
          to: 'Jonas (Room 210)',
          body: 'Hey Jonas! Pub crawl meets 22:00 in the lobby bar (moved indoors, rain\'s coming 🌧). First round of icebreakers is on the house — see you down there! 🎉',
        },
        {
          kind: 'whatsapp',
          to: 'Sofía',
          language: 'Spanish',
          body: '¡Hola Sofía! 🙌 ¡Claro que sí! Llegáis a las 21:50 y salimos a las 22:00 — tiempo de sobra. Dejad las mochilas en recepción y nos vemos en el bar del lobby (con la lluvia nos quedamos dentro 🌧). ¡Hasta ahora!',
          translation: 'Hi Sofía! 🙌 Of course! You arrive at 21:50 and we leave at 22:00 — plenty of time. Drop your backpacks at reception and meet us in the lobby bar (with the rain we\'re staying indoors 🌧). See you soon!',
        },
      ],
      completionLabel: 'WhatsApp replies sent',
      category: 'whatsapp',
    },
  },

  // ── Pub crawl weather move ───────────────────────────────────────
  {
    at: 47,
    type: 'action',
    action: {
      id: 'act-pubcrawl',
      teammate: 'traveller',
      title: 'Move pub crawl meeting point indoors + group announcement',
      summary: '14 confirmed · 2 delayed arrivals · heavy rain from 22:00. Recommend moving the courtyard meet-up to the lobby bar and announcing it now.',
      reasoning:
        'Rain probability is 90%, well past the 60% weather-contingency threshold, so the outdoor meeting point moves to the lobby bar. The announcement must go out at least 20 minutes before the 22:00 meeting time — it is ready to send now (34 minutes ahead).',
      citations: [{ docId: 'events', ref: '§3.4' }],
      requiresApproval: true,
      drafts: [
        {
          kind: 'whatsapp',
          to: 'Pub Crawl 🍻 group (16 members)',
          body: '☔ Small change of plan, crew! Rain\'s rolling in at 22:00, so tonight\'s pub crawl now meets in the LOBBY BAR instead of the courtyard. Same time — 22:00 sharp. Stay dry, first stop is 5 min away under cover. See you at the bar! 🍻',
        },
      ],
      completionLabel: 'Announcement sent to group',
      category: 'event',
    },
  },
  { at: 48, type: 'status', teammate: 'traveller', status: null },

  // ── Event 4: Booking.com reservation ─────────────────────────────
  {
    at: 51,
    type: 'incoming',
    event: {
      id: 'ev-booking',
      channel: 'booking',
      from: 'Booking.com',
      preview: 'New reservation — Tom H., 2 nights, 6-bed dorm, arrives tomorrow',
    },
  },
  { at: 52, type: 'status', teammate: 'stay', status: 'Ingesting Booking.com reservation' },
  {
    at: 56,
    type: 'action',
    action: {
      id: 'act-booking',
      teammate: 'stay',
      title: 'Reservation ingested — Tom H. allocated bed 4, Room 210',
      summary: 'Matched to the 6-bed dorm with the lowest occupancy. No conflicts for either night.',
      reasoning:
        'OTA reservations are allocated automatically to the matching room type with the lowest occupancy. Room 210 (6-bed mixed dorm) has 3 of 6 beds free for both nights, so no conflict and no guest contact needed — this is an internal action.',
      citations: [{ docId: 'room-allocation', ref: '§2.2' }],
      requiresApproval: false,
      completionLabel: 'Allocated · PMS updated',
      category: 'booking',
    },
  },
  { at: 57, type: 'status', teammate: 'stay', status: null },

  // ── Compensation recommendation ──────────────────────────────────
  { at: 60, type: 'status', teammate: 'traveller', status: 'Reviewing service recovery for the room move' },
  {
    at: 64,
    type: 'action',
    action: {
      id: 'act-compensation',
      teammate: 'traveller',
      title: 'Offer Anna & Lukas free breakfast — goodwill gesture',
      summary: 'Involuntary room change after a confirmed booking, landing at 00:45. Two breakfast vouchers (€8 each) are within the goodwill threshold.',
      reasoning:
        'The guests are being moved after their booking was confirmed, which qualifies for a proactive goodwill gesture of up to €10 per guest. Two breakfast vouchers at €8 each are within threshold — but all guest-facing compensation still requires staff approval before it is offered.',
      citations: [
        { docId: 'compensation', ref: '§4.3' },
        { docId: 'compensation', ref: '§4.1' },
      ],
      requiresApproval: true,
      drafts: [
        {
          kind: 'internal',
          body: 'Add to the late-arrival email (or hand over at check-in): "Breakfast\'s on us tomorrow, by the way — grab your vouchers at the desk when you check in ☕"',
        },
      ],
      completionLabel: 'Vouchers added to booking',
      category: 'compensation',
    },
  },
  { at: 65, type: 'status', teammate: 'traveller', status: null },

  // ── Routine email ────────────────────────────────────────────────
  {
    at: 67,
    type: 'incoming',
    event: {
      id: 'ev-email-faq',
      channel: 'email',
      from: 'Maya O\'Connell',
      preview: 'Can I leave my backpack before check-in?',
      detail: 'Hiya! My bus gets in at 9am but check-in is 3pm — can I leave my backpack somewhere until then? Thanks! Maya',
    },
  },
  { at: 68, type: 'status', teammate: 'inbox', status: 'Answering a routine question from the House FAQ' },
  {
    at: 72,
    type: 'action',
    action: {
      id: 'act-faq-email',
      teammate: 'inbox',
      title: 'Reply to Maya — luggage storage before check-in',
      summary: 'Routine FAQ question, answered from the House FAQ. Ready to send.',
      reasoning:
        'Maya asked whether she can leave her backpack before the 15:00 check-in. The House FAQ confirms free luggage storage on the day of arrival, so this is a straightforward drafted reply — held for approval because it is guest-facing.',
      citations: [{ docId: 'house-faq', ref: '§1.1' }],
      requiresApproval: true,
      drafts: [
        {
          kind: 'email',
          to: 'maya.oconnell@outlook.com',
          subject: 'Yes — drop your bag any time! 🎒',
          body: 'Hey Maya! 👋\n\nAbsolutely — luggage storage is free on the day you arrive. Just come to the desk whenever you land and we\'ll lock your backpack in the luggage room next to reception. No booking needed.\n\nThen go explore the city and your bed will be ready from 15:00 😊\n\nSee you soon!\nThe Basecamp crew',
        },
      ],
      completionLabel: 'Email sent',
      category: 'email',
    },
  },
  { at: 73, type: 'status', teammate: 'inbox', status: 'Watching the inbox quietly' },

  // ── Reception finishes ───────────────────────────────────────────
  { at: RECEPTION_FREE_AT, type: 'receptionFree' },
]
