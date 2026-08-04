import { useMemo } from 'react'
import { buildStories, type BulletTone } from '../data/stories'
import { useDemo } from '../state/engine'

const MARKERS: Record<BulletTone, { char: string; classes: string }> = {
  done: { char: '✓', classes: 'text-emerald-700' },
  pending: { char: '○', classes: 'text-stone-500' },
  warn: { char: '⚠', classes: 'text-rose-600' },
  muted: { char: '–', classes: 'text-stone-400' },
}

export function KeepingTabs() {
  const { state } = useDemo()
  const stories = useMemo(() => buildStories(state.feed, state.actions), [state.feed, state.actions])

  if (stories.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center">
        <div className="text-3xl" aria-hidden>
          📌
        </div>
        <p className="mt-2 text-sm font-medium text-stone-500">Nothing to keep tabs on yet.</p>
        <p className="text-xs text-stone-400">
          Ongoing stories around the hostel will be pinned here as they unfold.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-3 px-1 text-[11px] leading-relaxed text-stone-400">
        The ongoing stories around the hostel — each note reflects what you've approved or
        rejected, and stays pinned until its story ends. Approve fast, never lose the thread.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stories.map((story, i) => (
          <div
            key={story.id}
            className={`rise-in flex flex-col rounded-md border border-yellow-200/80 bg-yellow-100 p-3.5 shadow-sm shadow-yellow-200/60 ${
              i % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
            }`}
          >
            <div className="flex items-start gap-1.5 text-[13px] font-bold leading-snug text-stone-800">
              <span aria-hidden>{story.emoji}</span>
              <span>{story.headline}</span>
            </div>
            <ul className="mt-2 flex-1 space-y-1.5">
              {story.bullets.map((b) => {
                const marker = MARKERS[b.tone]
                return (
                  <li key={b.text} className="flex items-start gap-1.5 text-[11px] leading-snug text-stone-700">
                    <span className={`mt-px w-3 shrink-0 text-center font-bold ${marker.classes}`} aria-hidden>
                      {marker.char}
                    </span>
                    <span className={b.tone === 'muted' ? 'text-stone-500' : ''}>{b.text}</span>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 border-t border-yellow-200 pt-1.5 text-[10px] italic text-stone-500/80">
              Clears {story.until}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
