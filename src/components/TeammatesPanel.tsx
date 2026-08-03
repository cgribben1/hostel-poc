import { TEAMMATES } from '../data/policies'
import { useDemo } from '../state/engine'

export function TeammatesPanel() {
  const { state } = useDemo()
  return (
    <section>
      <h2 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-stone-400">
        Your AI teammates
      </h2>
      <div className="space-y-2">
        {TEAMMATES.map((t) => {
          const status = state.statuses[t.id]
          const working = Boolean(status) && status !== 'Watching the inbox quietly'
          return (
            <div
              key={t.id}
              className={`rounded-xl border bg-white p-3 transition-colors ${
                working ? 'border-amber-300 shadow-sm shadow-amber-100' : 'border-stone-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${
                    working ? 'bg-amber-50' : 'bg-stone-100'
                  }`}
                  aria-hidden
                >
                  {t.emoji}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="text-[13px] font-semibold">{t.name}</div>
                  {status ? (
                    <div
                      className={`mt-0.5 text-xs ${
                        working ? 'text-amber-700 working-dots' : 'text-stone-400'
                      }`}
                    >
                      {status}
                    </div>
                  ) : (
                    <div className="mt-0.5 text-xs text-stone-400">Idle · {t.tagline}</div>
                  )}
                </div>
                {working && (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 soft-blink" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
