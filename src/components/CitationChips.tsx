import type { Citation } from '../types'
import { POLICY_MAP } from '../data/policies'
import { useDemo } from '../state/engine'

export function CitationChips({ citations, usedBy }: { citations: Citation[]; usedBy: string }) {
  const { dispatch } = useDemo()
  return (
    <div className="flex flex-wrap gap-1.5">
      {citations.map((c) => {
        const doc = POLICY_MAP[c.docId]
        if (!doc) return null
        return (
          <button
            key={`${c.docId}-${c.ref}`}
            onClick={() => dispatch({ type: 'openEvidence', target: { citation: c, usedBy } })}
            className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600 ring-1 ring-stone-200 transition hover:bg-amber-50 hover:text-amber-800 hover:ring-amber-300 cursor-pointer"
            title={`Open evidence: ${doc.title} ${c.ref}`}
          >
            <span aria-hidden>{doc.emoji}</span>
            {doc.title} {c.ref}
          </button>
        )
      })}
    </div>
  )
}
