import { useMemo, useState } from 'react'
import { useDemo } from '../state/engine'
import { buildStories } from '../data/stories'
import { ActionCard } from './ActionCard'
import { AuditTrail } from './AuditTrail'
import { KeepingTabs } from './KeepingTabs'

type Tab = 'review' | 'all' | 'tabs' | 'audit'

export function ActionQueue() {
  const { state } = useDemo()
  const [tab, setTab] = useState<Tab>('all')
  const needsReview = state.actions.filter((a) => a.status === 'suggested')
  const storyCount = useMemo(
    () => buildStories(state.feed, state.actions).length,
    [state.feed, state.actions],
  )

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: 'all', label: 'All activity', count: state.actions.length },
    { id: 'review', label: 'Needs review', count: needsReview.length },
    { id: 'tabs', label: '📌 Keeping tabs', count: storyCount },
    { id: 'audit', label: 'Audit trail' },
  ]

  const visible = tab === 'review' ? needsReview : state.actions

  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-center gap-1 rounded-xl bg-stone-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              tab === t.id ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            {t.label}
            {t.count !== undefined && t.count > 0 && (
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                  t.id === 'review' ? 'bg-violet-100 text-violet-700' : 'bg-stone-200 text-stone-500'
                }`}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {tab === 'audit' ? (
        <AuditTrail />
      ) : tab === 'tabs' ? (
        <KeepingTabs />
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center">
          <div className="text-3xl" aria-hidden>
            🧘
          </div>
          <p className="mt-2 text-sm font-medium text-stone-500">
            {tab === 'review' ? 'Nothing waiting for you.' : 'The teammates are watching quietly.'}
          </p>
          <p className="text-xs text-stone-400">
            {tab === 'review'
              ? 'Everything guest-facing has been reviewed.'
              : 'Actions will appear here as things happen around the hostel.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((a) => (
            <ActionCard key={a.spec.id} action={a} />
          ))}
        </div>
      )}
    </section>
  )
}
