import { RECEPTION_FREE_AT, storyTime, useDemo } from '../state/engine'
import { STORY_SPEED } from '../data/scenario'

export function Header() {
  const { state, dispatch } = useDemo()
  const busy = state.phase === 'running'
  const remainingStoryMin = Math.max(
    1,
    Math.ceil(((RECEPTION_FREE_AT - state.elapsed) * STORY_SPEED) / 60),
  )

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl" aria-hidden>
            ⛺
          </span>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight">Basecamp AI</div>
            <div className="text-[11px] text-stone-500">Generator Barcelona · Front Desk</div>
          </div>
        </div>

        <div className="mx-2 hidden h-8 w-px bg-stone-200 sm:block" />

        {busy ? (
          <div className="flex items-center gap-2.5 rounded-full bg-orange-50 px-4 py-1.5 ring-1 ring-orange-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-60 soft-blink" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />
            </span>
            <div className="leading-tight">
              <div className="text-[13px] font-semibold text-orange-800">Reception busy</div>
              <div className="text-[11px] text-orange-700/80">
                Helping travellers… est. {remainingStoryMin} min
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 rounded-full bg-emerald-50 px-4 py-1.5 ring-1 ring-emerald-200">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <div className="text-[13px] font-semibold text-emerald-800">
              Sarah is back at the desk
            </div>
          </div>
        )}

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <div className="font-mono text-sm font-semibold tabular-nums">
              {storyTime(state.elapsed)}
            </div>
            <div className="text-[10px] uppercase tracking-wide text-stone-400">hostel time</div>
          </div>
          {busy && (
            <button
              onClick={() => dispatch({ type: 'skip' })}
              className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-700 cursor-pointer"
            >
              Finish check-in now ⏩
            </button>
          )}
          <button
            onClick={() => dispatch({ type: 'reset' })}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-500 ring-1 ring-stone-200 transition hover:bg-stone-100 cursor-pointer"
          >
            Restart demo
          </button>
        </div>
      </div>
    </header>
  )
}
