import type { ActionStatus } from '../types'

const STYLES: Record<ActionStatus, { label: string; emoji: string; classes: string }> = {
  suggested: {
    label: 'AI Suggested',
    emoji: '🤖',
    classes: 'bg-violet-50 text-violet-700 ring-violet-200',
  },
  approved: {
    label: 'Human Approved',
    emoji: '👤',
    classes: 'bg-sky-50 text-sky-700 ring-sky-200',
  },
  edited: {
    label: 'Human Edited',
    emoji: '✏️',
    classes: 'bg-amber-50 text-amber-700 ring-amber-200',
  },
  completed: {
    label: 'Completed',
    emoji: '✅',
    classes: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
  rejected: {
    label: 'Rejected',
    emoji: '❌',
    classes: 'bg-rose-50 text-rose-600 ring-rose-200',
  },
}

export function StatusBadge({ status }: { status: ActionStatus }) {
  const s = STYLES[status]
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${s.classes}`}
    >
      <span aria-hidden>{s.emoji}</span>
      {s.label}
    </span>
  )
}
