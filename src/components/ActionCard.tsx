import { useState } from 'react'
import type { ActionState, Draft } from '../types'
import { TEAMMATE_MAP } from '../data/policies'
import { useDemo } from '../state/engine'
import { StatusBadge } from './StatusBadge'
import { CitationChips } from './CitationChips'

function DraftBlock({ draft, body }: { draft: Draft; body: string }) {
  if (draft.kind === 'email') {
    return (
      <div className="overflow-hidden rounded-lg border border-stone-200">
        <div className="space-y-0.5 border-b border-stone-100 bg-stone-50 px-3 py-2 text-[11px] text-stone-500">
          <div>
            <span className="font-semibold text-stone-400">To:</span> {draft.to}
          </div>
          <div>
            <span className="font-semibold text-stone-400">Subject:</span>{' '}
            <span className="font-medium text-stone-700">{draft.subject}</span>
          </div>
        </div>
        <p className="whitespace-pre-wrap bg-white px-3 py-2.5 text-xs leading-relaxed text-stone-700">
          {body}
        </p>
      </div>
    )
  }
  if (draft.kind === 'whatsapp') {
    return (
      <div className="rounded-lg bg-emerald-50/70 p-2.5 ring-1 ring-emerald-100">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700/70">
          💬 To {draft.to}
          {draft.language && ` · in ${draft.language}`}
        </div>
        <p className="whitespace-pre-wrap text-xs leading-relaxed text-stone-700">{body}</p>
        {draft.translation && (
          <details className="mt-1.5">
            <summary className="cursor-pointer text-[10px] font-semibold text-emerald-700 hover:underline">
              🇬🇧 English translation for staff
            </summary>
            <p className="mt-1 rounded-md bg-white/70 p-2 text-[11px] italic leading-relaxed text-stone-500">
              {draft.translation}
            </p>
          </details>
        )}
      </div>
    )
  }
  return (
    <div className="rounded-lg bg-stone-50 p-2.5 text-xs leading-relaxed text-stone-600 ring-1 ring-stone-200">
      {body}
    </div>
  )
}

export function ActionCard({ action }: { action: ActionState }) {
  const { state, dispatch } = useDemo()
  const { spec } = action
  const teammate = TEAMMATE_MAP[spec.teammate]
  const editing = state.editingId === spec.id
  const [editText, setEditText] = useState('')
  const firstDraft = spec.drafts?.[0]
  const resolved = action.status === 'rejected' || action.status === 'completed'

  return (
    <article
      className={`rise-in rounded-2xl border bg-white p-4 shadow-sm transition ${
        action.status === 'suggested'
          ? 'border-violet-200 shadow-violet-100/60'
          : action.status === 'rejected'
            ? 'border-stone-200 opacity-60'
            : 'border-stone-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-stone-100 text-base" aria-hidden>
            {teammate.emoji}
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-semibold text-stone-400">
              {teammate.name} · <span className="font-mono tabular-nums">{action.createdAt}</span>
            </div>
            <h3 className="text-sm font-bold text-stone-800">{spec.title}</h3>
          </div>
        </div>
        <StatusBadge status={action.status} />
      </div>

      <p className="mt-2 text-xs leading-relaxed text-stone-600">{spec.summary}</p>

      {spec.collaboration && (
        <div className="mt-3 rounded-lg bg-stone-50 p-2.5 ring-1 ring-stone-100">
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-stone-400">
            Teammate collaboration
          </div>
          <ol className="space-y-1">
            {spec.collaboration.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[11px] text-stone-600">
                <span className="mt-px" aria-hidden>
                  {TEAMMATE_MAP[c.teammate].emoji}
                </span>
                <span>{c.step}</span>
                {i < spec.collaboration!.length - 1 && <span className="text-stone-300">→</span>}
              </li>
            ))}
          </ol>
        </div>
      )}

      {spec.drafts && !editing && (
        <div className="mt-3 space-y-2">
          {spec.drafts.map((d, i) => (
            <DraftBlock key={i} draft={d} body={i === 0 && action.editedBody ? action.editedBody : d.body} />
          ))}
        </div>
      )}

      {editing && firstDraft && (
        <div className="mt-3">
          <textarea
            autoFocus
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={8}
            className="w-full resize-y rounded-lg border border-amber-300 bg-amber-50/40 p-3 text-xs leading-relaxed text-stone-700 outline-none focus:ring-2 focus:ring-amber-300"
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => dispatch({ type: 'saveEdit', id: spec.id, body: editText })}
              className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-600 cursor-pointer"
            >
              Save & send ✏️
            </button>
            <button
              onClick={() => dispatch({ type: 'cancelEdit' })}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-500 ring-1 ring-stone-200 transition hover:bg-stone-100 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <details className="mt-3">
        <summary className="cursor-pointer text-[11px] font-semibold text-stone-400 transition hover:text-stone-600">
          Why is this suggested?
        </summary>
        <p className="mt-1.5 rounded-lg bg-violet-50/60 p-2.5 text-[11px] leading-relaxed text-stone-600 ring-1 ring-violet-100">
          {spec.reasoning}
        </p>
      </details>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <CitationChips citations={spec.citations} usedBy={`${teammate.emoji} ${teammate.name} · ${spec.title}`} />
        {action.status === 'suggested' && !editing && (
          <div className="flex gap-1.5">
            <button
              onClick={() => dispatch({ type: 'approve', id: spec.id })}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700 cursor-pointer"
            >
              Approve
            </button>
            {firstDraft && (
              <button
                onClick={() => {
                  setEditText(action.editedBody ?? firstDraft.body)
                  dispatch({ type: 'openEdit', id: spec.id })
                }}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-600 ring-1 ring-stone-300 transition hover:bg-stone-100 cursor-pointer"
              >
                Edit
              </button>
            )}
            <button
              onClick={() => dispatch({ type: 'reject', id: spec.id })}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-500 ring-1 ring-rose-200 transition hover:bg-rose-50 cursor-pointer"
            >
              Reject
            </button>
          </div>
        )}
        {action.status === 'approved' || action.status === 'edited' ? (
          <span className="text-[11px] font-medium text-sky-600 working-dots">
            {spec.completionLabel.split('·')[0].trim()} in progress
          </span>
        ) : null}
        {resolved && action.status === 'completed' && (
          <span className="text-[11px] font-semibold text-emerald-600">
            ✅ {spec.completionLabel}
            {action.resolvedBy
              ? ` · ${action.editedBody ? 'edited' : 'approved'} by ${action.resolvedBy}`
              : ' · internal action, auto-executed'}
          </span>
        )}
        {action.status === 'rejected' && (
          <span className="text-[11px] font-semibold text-rose-500">
            ❌ Rejected by {action.resolvedBy} — no action taken
          </span>
        )}
      </div>
    </article>
  )
}
