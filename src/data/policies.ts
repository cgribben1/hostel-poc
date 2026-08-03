import type { PolicyDoc, Teammate } from '../types'

export const TEAMMATES: Teammate[] = [
  { id: 'inbox', name: 'Inbox Teammate', emoji: '📧', tagline: 'Reads email, detects intent, drafts replies' },
  { id: 'stay', name: 'Stay Teammate', emoji: '🛏', tagline: 'Rooms, arrivals, conflicts and moves' },
  { id: 'house', name: 'House Teammate', emoji: '🛠', tagline: 'Maintenance, repairs, room availability' },
  { id: 'traveller', name: 'Traveller Teammate', emoji: '🌍', tagline: 'Guest comms, events, tone of voice' },
]

export const TEAMMATE_MAP = Object.fromEntries(TEAMMATES.map((t) => [t.id, t])) as Record<
  Teammate['id'],
  Teammate
>

export const POLICIES: PolicyDoc[] = [
  {
    id: 'late-checkin',
    title: 'Late Check-in Policy',
    emoji: '🌙',
    sections: [
      {
        ref: '§2.1',
        title: 'Arrivals after 23:00',
        excerpt:
          'Reception is staffed 24/7, but between 23:00 and 07:00 the front door is locked for guest safety. Guests arriving after 23:00 must be sent the night door code and a short walking map from the metro before 21:00 on the day of arrival.',
      },
      {
        ref: '§2.3',
        title: 'Delayed flights and transport',
        excerpt:
          'When a guest notifies us of a delayed arrival, hold the bed without penalty until 03:00. Confirm the new ETA back to the guest, send the night door code, and flag the arrival on the night shift handover board so the night porter expects them by name.',
      },
    ],
  },
  {
    id: 'room-allocation',
    title: 'Room Allocation Rules',
    emoji: '🗝️',
    sections: [
      {
        ref: '§1.4',
        title: 'Rooms with active maintenance issues',
        excerpt:
          'A room with an open maintenance ticket affecting guest comfort (water, heating, electrics, locks) must not receive new arrivals. Reassign incoming guests like-for-like or better, preferring the same floor and the same room type. The original booking rate is always honoured.',
      },
      {
        ref: '§2.2',
        title: 'OTA reservations',
        excerpt:
          'New reservations from booking channels (Booking.com, Hostelworld) are allocated automatically to the matching room type with the lowest occupancy, keeping group beds together where possible. Allocation is an internal action and does not require guest contact.',
      },
    ],
  },
  {
    id: 'maintenance',
    title: 'Maintenance Handbook',
    emoji: '🔧',
    sections: [
      {
        ref: '§5.2',
        title: 'Hot water and heating failures',
        excerpt:
          'Loss of hot water is a HIGH priority fault. Raise a job immediately, block the affected room from new allocations, and if guests are due to occupy the room within 24 hours, notify the on-call plumber straight away rather than waiting for the morning round.',
      },
      {
        ref: '§1.3',
        title: 'Raising jobs',
        excerpt:
          'Every fault report must become a ticket within 15 minutes: room number, issue, priority, reporter, and photos where available. Tickets are internal operational actions and do not require duty manager approval to raise.',
      },
    ],
  },
  {
    id: 'compensation',
    title: 'Compensation Policy',
    emoji: '🤝',
    sections: [
      {
        ref: '§4.3',
        title: 'Involuntary room changes',
        excerpt:
          'If we move a guest after their booking was confirmed — for maintenance or overbooking — offer a small gesture of goodwill up to €10 per guest (free breakfast, bar credit, or late checkout). Anything above €10 per guest, and all cash refunds, require duty manager approval.',
      },
      {
        ref: '§4.1',
        title: 'Principles',
        excerpt:
          'Compensation is a hospitality gesture, not an admission of fault. Offer it proactively before the guest complains. All guest-facing compensation must be approved by a staff member before it is communicated.',
      },
    ],
  },
  {
    id: 'events',
    title: 'Event Guidelines',
    emoji: '🎉',
    sections: [
      {
        ref: '§3.2',
        title: 'Sign-ups and late joiners',
        excerpt:
          'Guests can join social events until the group departs the building. Late joiners who miss departure can be sent the address of the first stop and the host\'s WhatsApp so they can catch up — never leave a solo traveller without a way to find the group.',
      },
      {
        ref: '§3.4',
        title: 'Weather contingency',
        excerpt:
          'Outdoor meeting points (courtyard, rooftop) move to the lobby bar when rain probability exceeds 60%. Announce the change on the event WhatsApp group at least 20 minutes before the meeting time so nobody waits outside.',
      },
    ],
  },
  {
    id: 'housekeeping-sop',
    title: 'Housekeeping SOP',
    emoji: '🧹',
    sections: [
      {
        ref: '§2.1',
        title: 'Fault reporting',
        excerpt:
          'Housekeepers report faults the moment they are found — via the staff app or reception — with room number, description, and whether the room is currently occupied or expecting arrivals. Reports feed directly into the maintenance queue.',
      },
    ],
  },
  {
    id: 'house-faq',
    title: 'House FAQ',
    emoji: '📖',
    sections: [
      {
        ref: '§1.1',
        title: 'Luggage storage',
        excerpt:
          'Free luggage storage is available on the day of arrival and the day of departure, in the locked luggage room next to reception. Guests just need to ask at the desk — no booking needed.',
      },
      {
        ref: '§1.6',
        title: 'Towels and linen',
        excerpt:
          'Bed linen is always included. Towels are included in private rooms; dorm guests can rent a fresh towel at reception for €2 or bring their own. Travel towels are also sold at the desk.',
      },
    ],
  },
]

export const POLICY_MAP = Object.fromEntries(POLICIES.map((d) => [d.id, d])) as Record<string, PolicyDoc>

export function resolveCitation(docId: string, ref: string) {
  const doc = POLICY_MAP[docId]
  const section = doc?.sections.find((s) => s.ref === ref)
  return doc && section ? { doc, section } : null
}
