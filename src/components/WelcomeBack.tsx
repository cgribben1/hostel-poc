import { useDemo } from '../state/engine'

export function WelcomeBack() {
  const { state, dispatch } = useDemo()
  if (state.phase !== 'done' || state.welcomeDismissed) return null

  const count = (pred: (a: (typeof state.actions)[number]) => boolean) =>
    state.actions.filter(pred).length

  const emailsDrafted = count((a) => a.spec.category === 'email')
  const whatsappPrepared = state.actions.reduce(
    (sum, a) => sum + (a.spec.drafts?.filter((d) => d.kind === 'whatsapp').length ?? 0),
    0,
  )
  const maintenance = count((a) => a.spec.category === 'maintenance')
  const roomMoves = count((a) => a.spec.category === 'room')
  const bookings = count((a) => a.spec.category === 'booking')
  const awaiting = count((a) => a.status === 'suggested')

  const lines = [
    emailsDrafted > 0 && `${emailsDrafted} email repl${emailsDrafted === 1 ? 'y' : 'ies'} drafted`,
    whatsappPrepared > 0 &&
      `${whatsappPrepared} WhatsApp messages prepared (pub crawl moved indoors 🌧)`,
    roomMoves > 0 && `Room move prepared for tonight's late arrivals`,
    maintenance > 0 && `Maintenance job raised · plumber notified`,
    bookings > 0 && `New Booking.com reservation ingested & allocated`,
  ].filter(Boolean) as string[]

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-stone-900/40 p-4 backdrop-blur-sm overlay-in">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl rise-in">
        <div className="text-4xl" aria-hidden>
          👋
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">Welcome back, Sarah</h2>
        <p className="mt-1 text-sm text-stone-500">While you were with your guests…</p>

        <ul className="mt-5 space-y-2.5">
          {lines.map((line) => (
            <li key={line} className="flex items-start gap-2.5 text-sm text-stone-700">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                ✓
              </span>
              {line}
            </li>
          ))}
          {awaiting > 0 && (
            <li className="flex items-start gap-2.5 text-sm font-semibold text-violet-700">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-100 text-[11px]">
                🤖
              </span>
              {awaiting} item{awaiting === 1 ? '' : 's'} awaiting your approval
            </li>
          )}
        </ul>

        <p className="mt-5 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100">
          Nothing urgent requires your attention. Nothing was sent to a guest without you.
        </p>

        <button
          onClick={() => dispatch({ type: 'dismissWelcome' })}
          className="mt-6 w-full rounded-xl bg-stone-900 py-3 text-sm font-bold text-white transition hover:bg-stone-700 cursor-pointer"
        >
          Review the queue →
        </button>
      </div>
    </div>
  )
}
