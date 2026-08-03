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

  return (
    <section className="mt-6">
      <h2 className="mb-0.5 px-1 text-[11px] font-bold uppercase tracking-wider text-stone-400">
        📌 Keeping tabs
      </h2>
      <p className="mb-2 px-1 text-[10px] leading-snug text-stone-400">
        Ongoing stories around the hostel — each note stays up until its story ends.
      </p>
      {stories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 p-4 text-center text-xs text-stone-400">
          Nothing to keep tabs on yet.
        </div>
      ) : (
        <div className="space-y-3">
          {stories.map((story, i) => (
            <div
              key={story.id}
              className={`rise-in rounded-md border border-yellow-200/80 bg-yellow-100 p-3 shadow-sm shadow-yellow-200/60 ${
                i % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
              }`}
            >
              <div className="flex items-start gap-1.5 text-[13px] font-bold leading-snug text-stone-800">
                <span aria-hidden>{story.emoji}</span>
                <span>{story.headline}</span>
              </div>
              <ul className="mt-1.5 space-y-1">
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
              <div className="mt-2 border-t border-yellow-200 pt-1.5 text-[10px] italic text-stone-500/80">
                Clears {story.until}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
