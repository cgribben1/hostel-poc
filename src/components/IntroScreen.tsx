import { TEAMMATES } from '../data/policies'
import { useDemo } from '../state/engine'

export function IntroScreen() {
  const { dispatch } = useDemo()

  return (
    <div className="grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-2xl text-center">
        <div className="text-5xl" aria-hidden>
          ⛺
        </div>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Basecamp AI</h1>
        <p className="mt-2 text-lg text-stone-500">
          The invisible AI teammate for modern hostels
        </p>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-stone-500">
          Hostel staff are at their best <em>with guests</em> — not behind a screen. Basecamp
          quietly handles the emails, WhatsApps, room moves and maintenance while reception is
          busy, and never sends anything guest-facing without a human saying yes.
        </p>

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
          {TEAMMATES.map((t) => (
            <div key={t.id} className="rounded-xl border border-stone-200 bg-white p-3">
              <div className="text-2xl" aria-hidden>
                {t.emoji}
              </div>
              <div className="mt-1 text-xs font-bold">{t.name.replace(' Teammate', '')}</div>
              <div className="mt-0.5 text-[10px] leading-snug text-stone-400">{t.tagline}</div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-orange-200 bg-orange-50 p-4 text-left">
          <div className="text-xs font-bold uppercase tracking-wide text-orange-700">
            The scenario
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
            It's <strong>21:26</strong> at Generator Barcelona. Sarah is about to check in a big
            group of backpackers (~6 minutes at the desk, compressed to 90 seconds here). While
            she's busy: a delayed-flight email, a broken shower, three pub-crawl WhatsApps, a new
            Booking.com reservation — and rain rolling in at 22:00.
          </p>
        </div>

        <button
          onClick={() => dispatch({ type: 'start' })}
          className="mt-8 rounded-2xl bg-stone-900 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-stone-700 cursor-pointer"
        >
          🎒 A group of backpackers walks in — start the demo
        </button>
        <p className="mt-3 text-[11px] text-stone-400">
          Scripted simulation · every AI recommendation cites its policy evidence · nothing
          guest-facing goes out without approval
        </p>
      </div>
    </div>
  )
}
