import { POLICY_MAP } from '../data/policies'
import { useDemo } from '../state/engine'

export function EvidencePanel() {
  const { state, dispatch } = useDemo()
  const target = state.evidence
  if (!target) return null

  const doc = POLICY_MAP[target.citation.docId]
  const section = doc?.sections.find((s) => s.ref === target.citation.ref)
  if (!doc || !section) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-stone-900/20 overlay-in"
        onClick={() => dispatch({ type: 'closeEvidence' })}
      />
      <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto border-l border-stone-200 bg-white shadow-2xl rise-in">
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-stone-100 bg-white/95 p-5 backdrop-blur">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              Evidence · retrieved from the knowledge base
            </div>
            <h3 className="mt-1 text-base font-bold">
              <span aria-hidden>{doc.emoji}</span> {doc.title}{' '}
              <span className="text-stone-400">{section.ref}</span>
            </h3>
          </div>
          <button
            onClick={() => dispatch({ type: 'closeEvidence' })}
            className="rounded-lg px-2 py-1 text-sm text-stone-400 transition hover:bg-stone-100 hover:text-stone-600 cursor-pointer"
            aria-label="Close evidence panel"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <div className="mb-1 text-xs font-bold text-amber-800">
              {section.ref} — {section.title}
            </div>
            <p className="text-sm leading-relaxed text-stone-700">
              <mark className="bg-amber-100/80 px-0.5">{section.excerpt}</mark>
            </p>
          </div>

          <div className="rounded-xl bg-stone-50 p-4 text-xs leading-relaxed text-stone-500 ring-1 ring-stone-200">
            <div className="mb-1 font-bold uppercase tracking-wide text-stone-400">Used by</div>
            {target.usedBy}
          </div>

          <div>
            <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-stone-400">
              Other sections in this document
            </div>
            <div className="space-y-2">
              {doc.sections
                .filter((s) => s.ref !== section.ref)
                .map((s) => (
                  <div key={s.ref} className="rounded-lg border border-stone-200 p-3">
                    <div className="text-xs font-semibold text-stone-600">
                      {s.ref} — {s.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-stone-400">{s.excerpt}</p>
                  </div>
                ))}
              {doc.sections.length === 1 && (
                <p className="text-[11px] text-stone-400">This is the only indexed section.</p>
              )}
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-stone-400">
            The teammate retrieved this excerpt before making its recommendation. You can always
            inspect the evidence before approving — the goal is transparency, not blind trust.
          </p>
        </div>
      </aside>
    </>
  )
}
