import { TEAMMATE_MAP } from '../data/policies'
import { useDemo } from '../state/engine'
import { CitationChips } from './CitationChips'

export function AuditTrail() {
  const { state } = useDemo()

  if (state.audit.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-400">
        Every AI action will be recorded here — nothing is hidden.
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4">
      <p className="mb-4 text-[11px] leading-relaxed text-stone-400">
        Immutable activity log. Every proposal, approval, edit and rejection is recorded with its
        reasoning and policy sources — so a manager can always answer <em>what happened, why, and
        who signed it off</em>.
      </p>
      <ol className="relative space-y-0 border-l border-stone-200 pl-5">
        {state.audit.map((e) => (
          <li key={e.id} className="relative pb-5 last:pb-0">
            <span
              className="absolute -left-[27px] grid h-4 w-4 place-items-center rounded-full bg-white text-[9px] ring-1 ring-stone-300"
              aria-hidden
            >
              {e.teammate ? TEAMMATE_MAP[e.teammate].emoji : '👤'}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-[11px] tabular-nums text-stone-400">{e.time}</span>
              {e.teammate && (
                <span className="text-[11px] font-semibold text-stone-500">
                  {TEAMMATE_MAP[e.teammate].name}
                </span>
              )}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-stone-700">{e.headline}</div>
            <div
              className={`mt-0.5 text-[11px] font-medium ${
                e.status.startsWith('Rejected')
                  ? 'text-rose-500'
                  : e.status.startsWith('Completed') || e.status.startsWith('Approved')
                    ? 'text-emerald-600'
                    : e.status.startsWith('Edited')
                      ? 'text-amber-600'
                      : 'text-violet-600'
              }`}
            >
              {e.status}
            </div>
            {e.reason && (
              <p className="mt-1 text-[11px] leading-relaxed text-stone-500">{e.reason}</p>
            )}
            {e.citations && e.citations.length > 0 && (
              <div className="mt-1.5">
                <CitationChips citations={e.citations} usedBy={e.headline} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
