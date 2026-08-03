import type { Channel } from '../types'
import { useDemo } from '../state/engine'

const CHANNEL_META: Record<Channel, { label: string; emoji: string; classes: string }> = {
  email: { label: 'Email', emoji: '✉️', classes: 'bg-sky-50 text-sky-700 ring-sky-200' },
  whatsapp: { label: 'WhatsApp', emoji: '💬', classes: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  housekeeping: { label: 'Housekeeping', emoji: '🧹', classes: 'bg-amber-50 text-amber-700 ring-amber-200' },
  booking: { label: 'Booking.com', emoji: '🧳', classes: 'bg-indigo-50 text-indigo-700 ring-indigo-200' },
  weather: { label: 'Weather', emoji: '🌧', classes: 'bg-stone-100 text-stone-600 ring-stone-300' },
}

export function EventFeed() {
  const { state } = useDemo()
  return (
    <section>
      <h2 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-stone-400">
        Incoming — while reception is busy
      </h2>
      {state.feed.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 p-4 text-center text-xs text-stone-400">
          Quiet for now…
        </div>
      ) : (
        <div className="space-y-2">
          {state.feed.map(({ event, time }) => {
            const meta = CHANNEL_META[event.channel]
            return (
              <div key={event.id} className="rise-in rounded-xl border border-stone-200 bg-white p-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${meta.classes}`}
                  >
                    <span aria-hidden>{meta.emoji}</span>
                    {meta.label}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-stone-400">{time}</span>
                </div>
                <div className="text-xs font-semibold text-stone-700">{event.from}</div>
                <div className="mt-0.5 text-xs leading-relaxed text-stone-500">{event.preview}</div>
                {event.detail && (
                  <details className="mt-1.5">
                    <summary className="cursor-pointer text-[11px] font-medium text-stone-400 hover:text-stone-600">
                      Show full message
                    </summary>
                    <p className="mt-1 rounded-lg bg-stone-50 p-2 text-[11px] leading-relaxed text-stone-500">
                      {event.detail}
                    </p>
                  </details>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
