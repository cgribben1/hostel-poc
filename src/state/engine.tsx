import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import type {
  ActionState,
  AuditEntry,
  Citation,
  IncomingEvent,
  TeammateId,
} from '../types'
import {
  RECEPTION_FREE_AT,
  SCENARIO,
  STAFF_NAME,
  STORY_CLOCK_START_MINUTES,
  STORY_SPEED,
} from '../data/scenario'

export function storyTime(elapsedRealSeconds: number): string {
  const total = STORY_CLOCK_START_MINUTES + Math.floor((elapsedRealSeconds * STORY_SPEED) / 60)
  const h = Math.floor(total / 60) % 24
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export interface FeedItem {
  event: IncomingEvent
  time: string
}

export interface EvidenceTarget {
  citation: Citation
  usedBy: string
}

interface DemoState {
  phase: 'intro' | 'running' | 'done'
  elapsed: number
  fired: number
  feed: FeedItem[]
  statuses: Record<TeammateId, string | null>
  actions: ActionState[]
  audit: AuditEntry[]
  welcomeDismissed: boolean
  evidence: EvidenceTarget | null
  editingId: string | null
}

const INITIAL: DemoState = {
  phase: 'intro',
  elapsed: 0,
  fired: 0,
  feed: [],
  statuses: { inbox: null, stay: null, house: null, traveller: null },
  actions: [],
  audit: [],
  welcomeDismissed: false,
  evidence: null,
  editingId: null,
}

type DemoAction =
  | { type: 'start' }
  | { type: 'reset' }
  | { type: 'tick'; elapsed: number }
  | { type: 'skip' }
  | { type: 'approve'; id: string }
  | { type: 'reject'; id: string }
  | { type: 'openEdit'; id: string }
  | { type: 'cancelEdit' }
  | { type: 'saveEdit'; id: string; body: string }
  | { type: 'complete'; id: string }
  | { type: 'dismissWelcome' }
  | { type: 'openEvidence'; target: EvidenceTarget }
  | { type: 'closeEvidence' }

const ORDERED = [...SCENARIO].sort((a, b) => a.at - b.at)

let auditSeq = 0
function entry(partial: Omit<AuditEntry, 'id'>): AuditEntry {
  return { id: `audit-${auditSeq++}`, ...partial }
}

function fireSteps(state: DemoState, elapsed: number): DemoState {
  let next = { ...state, elapsed }
  while (next.fired < ORDERED.length && ORDERED[next.fired].at <= elapsed) {
    const step = ORDERED[next.fired]
    const time = storyTime(step.at)
    switch (step.type) {
      case 'incoming':
        next = { ...next, feed: [{ event: step.event, time }, ...next.feed] }
        break
      case 'status':
        next = { ...next, statuses: { ...next.statuses, [step.teammate]: step.status } }
        break
      case 'action': {
        const auto = !step.action.requiresApproval
        const action: ActionState = {
          spec: step.action,
          status: auto ? 'completed' : 'suggested',
          createdAt: time,
          resolvedAt: auto ? time : undefined,
        }
        next = {
          ...next,
          actions: [action, ...next.actions],
          audit: [
            entry({
              time,
              teammate: step.action.teammate,
              headline: step.action.title,
              reason: step.action.reasoning,
              citations: step.action.citations,
              status: auto
                ? `Completed automatically — internal action · ${step.action.completionLabel}`
                : 'AI suggested · awaiting human review',
            }),
            ...next.audit,
          ],
        }
        break
      }
      case 'receptionFree':
        next = { ...next, phase: 'done' }
        break
    }
    next.fired += 1
  }
  return next
}

function updateAction(
  state: DemoState,
  id: string,
  update: (a: ActionState) => ActionState,
): DemoState {
  return {
    ...state,
    actions: state.actions.map((a) => (a.spec.id === id ? update(a) : a)),
  }
}

function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'start':
      return { ...INITIAL, phase: 'running' }
    case 'reset':
      return INITIAL
    case 'tick':
      return fireSteps(state, action.elapsed)
    case 'skip':
      return fireSteps(state, Math.max(state.elapsed, RECEPTION_FREE_AT))

    case 'approve': {
      const target = state.actions.find((a) => a.spec.id === action.id)
      if (!target || target.status !== 'suggested') return state
      const time = storyTime(state.elapsed)
      const next = updateAction(state, action.id, (a) => ({
        ...a,
        status: 'approved',
        resolvedBy: STAFF_NAME,
        resolvedAt: time,
      }))
      return {
        ...next,
        audit: [
          entry({
            time,
            teammate: target.spec.teammate,
            headline: target.spec.title,
            status: `Approved by ${STAFF_NAME} — no changes`,
          }),
          ...next.audit,
        ],
      }
    }

    case 'reject': {
      const target = state.actions.find((a) => a.spec.id === action.id)
      if (!target || target.status !== 'suggested') return state
      const time = storyTime(state.elapsed)
      const next = updateAction(state, action.id, (a) => ({
        ...a,
        status: 'rejected',
        resolvedBy: STAFF_NAME,
        resolvedAt: time,
      }))
      return {
        ...next,
        editingId: null,
        audit: [
          entry({
            time,
            teammate: target.spec.teammate,
            headline: target.spec.title,
            status: `Rejected by ${STAFF_NAME} — no action taken`,
          }),
          ...next.audit,
        ],
      }
    }

    case 'openEdit':
      return { ...state, editingId: action.id }
    case 'cancelEdit':
      return { ...state, editingId: null }

    case 'saveEdit': {
      const target = state.actions.find((a) => a.spec.id === action.id)
      if (!target || target.status !== 'suggested') return state
      const time = storyTime(state.elapsed)
      const next = updateAction(state, action.id, (a) => ({
        ...a,
        status: 'edited',
        editedBody: action.body,
        resolvedBy: STAFF_NAME,
        resolvedAt: time,
      }))
      return {
        ...next,
        editingId: null,
        audit: [
          entry({
            time,
            teammate: target.spec.teammate,
            headline: target.spec.title,
            status: `Edited by ${STAFF_NAME} before sending`,
          }),
          ...next.audit,
        ],
      }
    }

    case 'complete': {
      const target = state.actions.find((a) => a.spec.id === action.id)
      if (!target || (target.status !== 'approved' && target.status !== 'edited')) return state
      const time = storyTime(state.elapsed)
      const next = updateAction(state, action.id, (a) => ({ ...a, status: 'completed' }))
      return {
        ...next,
        audit: [
          entry({
            time,
            teammate: target.spec.teammate,
            headline: target.spec.title,
            status: `Completed · ${target.spec.completionLabel}`,
          }),
          ...next.audit,
        ],
      }
    }

    case 'dismissWelcome':
      return { ...state, welcomeDismissed: true }
    case 'openEvidence':
      return { ...state, evidence: action.target }
    case 'closeEvidence':
      return { ...state, evidence: null }
    default:
      return state
  }
}

const DemoContext = createContext<{
  state: DemoState
  dispatch: React.Dispatch<DemoAction>
} | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL)

  // Real-time clock driving the scenario
  useEffect(() => {
    if (state.phase === 'intro') return
    const startedAt = Date.now() - state.elapsed * 1000
    const interval = setInterval(() => {
      dispatch({ type: 'tick', elapsed: (Date.now() - startedAt) / 1000 })
    }, 250)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase])

  // Approved / edited actions "execute" after a short beat
  useEffect(() => {
    const pending = state.actions.filter((a) => a.status === 'approved' || a.status === 'edited')
    if (pending.length === 0) return
    const timers = pending.map((a) =>
      setTimeout(() => dispatch({ type: 'complete', id: a.spec.id }), 1400),
    )
    return () => timers.forEach(clearTimeout)
  }, [state.actions])

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider')
  return ctx
}

export { RECEPTION_FREE_AT, STAFF_NAME }
