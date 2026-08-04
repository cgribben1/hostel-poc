# ⛺ Basecamp AI

**The invisible AI teammate for modern hostels** — built for the Accenture FDE take-home. Four specialised AI teammates absorb front-desk admin (email, WhatsApp, room moves, maintenance) while staff are with guests. Nothing guest-facing sends without human approval, every recommendation cites the hostel's own policies with clickable evidence, and everything lands in an immutable audit trail.

**Run it:** `npm install && npm run dev` — press start and 6 minutes of hostel chaos play out in 90 seconds ("Finish check-in now ⏩" skips to the *Welcome back* moment).

## The note

**Company & problem.** Generator Hostels — a real, design-led European hostel group. Hostels sell *atmosphere*, but the staff who create it spend shifts context-switching between email, WhatsApp, OTA extranets, housekeeping and the PMS; every interruption is stolen hospitality. This attacks the core value driver (experience → reviews → direct bookings), not a back-office cost line. The wedge isn't "AI answers your email" — it's *"staff get their attention back, and you stay in control"*: specialised teammates over one chatbot, approval gates on anything guest-facing, policy citations with inspectable evidence, an immutable audit log.

**Assumptions.** A scripted simulation beats a live LLM for the first-room demo — deterministic, and it shows the operator experience, which *is* the product (the UI already matches the data contracts a real agent runtime would emit). Policies exist in written form and can be indexed for retrieval. Staff will accept a calm approval queue; they won't accept an AI that free-sends to guests. Deterministic work (e.g. OTA bed allocation) stays in plain rules — LLMs are only used where judgment or language is involved. Integrations (Booking.com, WhatsApp Business, Cloudbeds/Mews) are API-feasible; the real constraint is contracts, not tech.

**First 15 minutes, I'd ask:** ① Walk me through yesterday's evening shift — what interrupted reception most, and which interruptions actually needed a human? ② Which desk systems have APIs you already use? ③ Where do your policies live today, and how often do staff improvise instead? ④ What's your bar for letting an AI *send* to a guest — and what would 30 days of drafts-only need to show to loosen it? ⑤ When a guest complains, how long does reconstructing "what happened" take today?

## Production architecture

```mermaid
flowchart TD
    A["📨 Guest / staff event<br/>email · WhatsApp · Booking.com · housekeeping"] --> B["Webhook → ingestion<br/>(normalized event envelope)"]
    B --> Q["📬 Event queue"]
    Q --> O["Orchestrator<br/>routes to the right teammate"]
    O --> T["🤖 Teammate LLM call<br/>scoped instructions ·<br/>guest content fenced as data"]
    PMS["🏨 PMS / booking system"] -- "read-only tool calls<br/>(find booking, room status)" --> T
    KB["📚 Policy knowledge base<br/>(vector index)"] -- "retrieval: governing<br/>policy sections" --> T
    T --> P["📋 Structured proposal<br/>reasoning + citations"]
    P --> D{"Guest-facing?"}
    D -- "no · internal & reversible" --> X["⚡ Auto-execute"]
    D -- "yes" --> AQ["🙋 Approval queue"]
    AQ --> H["👤 Human:<br/>approve / edit / reject"]
    H -- "approved or edited" --> X
    H -- "rejected" --> R["❌ No action<br/>(logged as eval data)"]
    X --> W["✉️ Write API calls<br/>send email/WhatsApp · update PMS · raise ticket"]
    L[("📜 Immutable audit log")]
    B -.-> L
    T -.-> L
    P -.-> L
    H -.-> L
    W -.-> L

    style T fill:#ede9fe,stroke:#8b5cf6
    style AQ fill:#fef3c7,stroke:#f59e0b
    style H fill:#fef3c7,stroke:#f59e0b
    style L fill:#f5f5f4,stroke:#78716c
    style W fill:#d1fae5,stroke:#10b981
    style X fill:#d1fae5,stroke:#10b981
```

The model never touches write APIs directly; every handoff is structured JSON; every step appends to the audit log.

*React 19 · TypeScript · Vite · Tailwind 4 · no backend — the scenario is a typed event timeline (`src/data/scenario.ts`) played by a small reducer engine (`src/state/engine.tsx`). Built with Cursor.*
