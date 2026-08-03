import type { ActionState } from '../types'
import type { FeedItem } from '../state/engine'

export type BulletTone = 'done' | 'pending' | 'warn' | 'muted'

export interface StoryBullet {
  text: string
  tone: BulletTone
}

export interface StoryNote {
  id: string
  emoji: string
  headline: string
  bullets: StoryBullet[]
  /** When this note clears off the board */
  until: string
}

type Resolution = 'none' | 'pending' | 'done' | 'rejected'

function resolutionOf(a?: ActionState): Resolution {
  if (!a) return 'none'
  if (a.status === 'suggested') return 'pending'
  if (a.status === 'rejected') return 'rejected'
  return 'done'
}

/**
 * Derives the "Keeping tabs" board from live demo state. Notes are the
 * ongoing stories around the hostel; their bullets reflect what staff
 * actually approved, edited or rejected — so nothing gets accepted and
 * then forgotten.
 */
export function buildStories(feed: FeedItem[], actions: ActionState[]): StoryNote[] {
  const seen = (id: string) => feed.some((f) => f.event.id === id)
  const act = (id: string) => actions.find((a) => a.spec.id === id)
  const notes: StoryNote[] = []

  // ── Anna & Lukas — delayed arrival ───────────────────────────────
  if (seen('ev-email-delay')) {
    const bullets: StoryBullet[] = []
    const move = resolutionOf(act('act-room-move'))
    const email = resolutionOf(act('act-guest-email'))
    const comp = resolutionOf(act('act-compensation'))

    if (move === 'none') bullets.push({ text: 'Twin private · bed held until 03:00', tone: 'pending' })
    if (move === 'pending') bullets.push({ text: 'Room move 204 → 118 awaiting your OK', tone: 'pending' })
    if (move === 'done') bullets.push({ text: 'Moved Room 204 → 118', tone: 'done' })
    if (move === 'rejected') bullets.push({ text: 'Move rejected — still in 204 (no hot water)', tone: 'warn' })

    if (email === 'pending') bullets.push({ text: 'Night-code email drafted, not sent yet', tone: 'pending' })
    if (email === 'done') bullets.push({ text: 'Night code + room heads-up sent', tone: 'done' })
    if (email === 'rejected') bullets.push({ text: 'Email rejected — guests not told yet', tone: 'warn' })

    if (comp === 'pending') bullets.push({ text: 'Free breakfast suggested (€8 × 2)', tone: 'pending' })
    if (comp === 'done') bullets.push({ text: 'Free breakfast offered', tone: 'done' })
    if (comp === 'rejected') bullets.push({ text: 'Breakfast declined — no comp given', tone: 'muted' })

    notes.push({
      id: 'story-anna',
      emoji: '🌙',
      headline: 'Anna & Lukas — landing late, ETA 00:45',
      bullets,
      until: 'until they check out',
    })
  }

  // ── Room 204 — hot water ─────────────────────────────────────────
  if (seen('ev-housekeeping')) {
    const job = act('act-maintenance')
    notes.push({
      id: 'story-204',
      emoji: '🚿',
      headline: 'Room 204 — no hot water',
      bullets: job
        ? [
            { text: 'Job #88 raised · plumber notified', tone: 'done' },
            { text: 'Blocked from new arrivals', tone: 'done' },
          ]
        : [{ text: 'Reported by housekeeping — triaging', tone: 'pending' }],
      until: 'until hot water is restored',
    })
  }

  // ── Pub crawl tonight ────────────────────────────────────────────
  if (seen('ev-wa-1')) {
    const bullets: StoryBullet[] = []
    const replies = resolutionOf(act('act-whatsapp'))
    const move = resolutionOf(act('act-pubcrawl'))

    if (replies === 'done') bullets.push({ text: 'Priya, Jonas & Sofía confirmed — 17 going', tone: 'done' })
    else if (replies === 'rejected') bullets.push({ text: '3 guests still waiting on a reply', tone: 'warn' })
    else bullets.push({ text: '14 confirmed · Priya, Jonas & Sofía asking to join', tone: 'pending' })

    if (move === 'done') bullets.push({ text: 'Moved to lobby bar · group announced', tone: 'done' })
    else if (move === 'pending') bullets.push({ text: 'Indoor move drafted — announce before 21:40', tone: 'pending' })
    else if (move === 'rejected') bullets.push({ text: 'Still meeting outside — rain 90% at 22:00', tone: 'warn' })
    else if (seen('ev-weather')) bullets.push({ text: 'Heavy rain from 22:00 (90%)', tone: 'warn' })

    notes.push({
      id: 'story-pubcrawl',
      emoji: '🍻',
      headline: 'Pub crawl — 22:00 tonight',
      bullets,
      until: 'until the crawl departs',
    })
  }

  // ── Tom H. — new OTA booking ─────────────────────────────────────
  if (act('act-booking')) {
    notes.push({
      id: 'story-tom',
      emoji: '🧳',
      headline: 'Tom H. — arrives tomorrow',
      bullets: [
        { text: 'Booking.com · 2 nights', tone: 'done' },
        { text: 'Bed 4, Room 210 allocated', tone: 'done' },
      ],
      until: 'until he checks out',
    })
  }

  // ── Maya — early bag drop ────────────────────────────────────────
  if (seen('ev-email-faq')) {
    const reply = resolutionOf(act('act-faq-email'))
    notes.push({
      id: 'story-maya',
      emoji: '🎒',
      headline: 'Maya — bus lands 09:00 tomorrow',
      bullets:
        reply === 'done'
          ? [{ text: 'Told her: free bag drop from 09:00', tone: 'done' }]
          : reply === 'rejected'
            ? [{ text: 'Reply rejected — she\'s waiting on an answer', tone: 'warn' }]
            : [{ text: 'Luggage-storage reply drafted', tone: 'pending' }],
      until: 'until she checks in (15:00)',
    })
  }

  return notes
}
