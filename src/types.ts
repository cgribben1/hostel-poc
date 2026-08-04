export type TeammateId = 'inbox' | 'stay' | 'house' | 'traveller'

export interface Teammate {
  id: TeammateId
  name: string
  emoji: string
  tagline: string
}

export interface PolicySection {
  /** e.g. "§2.3" */
  ref: string
  title: string
  excerpt: string
}

export interface PolicyDoc {
  id: string
  title: string
  emoji: string
  sections: PolicySection[]
}

export interface Citation {
  docId: string
  ref: string
}

export type Channel = 'email' | 'whatsapp' | 'housekeeping' | 'booking' | 'weather'

export interface IncomingEvent {
  id: string
  channel: Channel
  from: string
  preview: string
  detail?: string
}

export type DraftKind = 'email' | 'whatsapp' | 'internal'

export interface Draft {
  kind: DraftKind
  to?: string
  subject?: string
  body: string
  /** Original language of the guest message, if not English */
  language?: string
  /** English translation shown to staff when the draft is in another language */
  translation?: string
}

export interface CollaborationStep {
  teammate: TeammateId
  step: string
}

export interface ActionSpec {
  id: string
  teammate: TeammateId
  title: string
  /** One-line "what & why" shown on the card */
  summary: string
  reasoning: string
  citations: Citation[]
  /** Guest-facing actions always require human approval */
  requiresApproval: boolean
  drafts?: Draft[]
  collaboration?: CollaborationStep[]
  /** Label used once the action completes, e.g. "Email sent" */
  completionLabel: string
  /** Category counted in the welcome-back summary */
  category: 'email' | 'whatsapp' | 'maintenance' | 'room' | 'booking' | 'event' | 'compensation'
}

export type ActionStatus = 'suggested' | 'approved' | 'edited' | 'completed' | 'rejected'

export interface ActionState {
  spec: ActionSpec
  status: ActionStatus
  /** Story-clock time the action was created */
  createdAt: string
  /** Body override after a human edit (applies to the first draft) */
  editedBody?: string
  resolvedBy?: string
  resolvedAt?: string
}

export interface AuditEntry {
  id: string
  time: string
  teammate: TeammateId | null
  headline: string
  reason?: string
  citations?: Citation[]
  status: string
}

export type ScenarioStep =
  | { at: number; type: 'incoming'; event: IncomingEvent }
  | { at: number; type: 'status'; teammate: TeammateId; status: string | null }
  | { at: number; type: 'action'; action: ActionSpec }
  | { at: number; type: 'receptionFree' }
