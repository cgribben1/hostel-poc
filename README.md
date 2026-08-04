# ⛺ Basecamp AI

**The invisible AI teammate for modern hostels.**

A working demo slice built for the Accenture FDE take-home exercise: what agentic AI looks like *for the people at the front desk* — not a chatbot, but a small team of specialised AI teammates that quietly absorb operational work while staff are with guests, with every guest-facing action gated behind human approval and every recommendation backed by clickable policy evidence.

## Run it

```bash
npm install
npm run dev
```

Open the printed URL, press **"A group of backpackers walks in"**, and watch 6 minutes of hostel chaos play out in 90 seconds. Use **"Finish check-in now ⏩"** to jump straight to the *"Welcome back, Sarah"* moment.

## What to look for in the demo

1. **Reception goes busy** — Sarah starts checking in a group; the 🟠 status pill counts down.
2. **Events flood in** — a delayed-flight email, housekeeping reports no hot water in Room 204, three pub-crawl WhatsApps (one in Spanish), a Booking.com reservation, a rain alert.
3. **Teammates collaborate** — the 📧 Inbox teammate detects the late arrival, 🛠 House flags the broken room, 🛏 Stay picks Room 118, 🌍 Traveller drafts a warm, human email. The collaboration trace is shown on the room-move card.
4. **Evidence, not vibes** — every recommendation cites hostel policy (`Late Check-in Policy §2.3` etc.). Click any citation to open the exact retrieved excerpt in a side panel.
5. **Humans stay in control** — internal actions (maintenance ticket, OTA allocation) auto-execute; anything guest-facing waits for **Approve / Edit / Reject**. Try editing the Spanish WhatsApp reply, or rejecting the breakfast-voucher compensation.
6. **Keeping tabs 📌** — a tab of post-it notes tracking every *ongoing story* (the late arrivals, the broken hot water, tonight's pub crawl). They update live with what you actually approved or rejected — so staff can approve quickly without losing the thread — and each note stays pinned until its story ends (check-out, hot water restored, crawl departs).
7. **Welcome back 👋** — when the check-in rush ends, Sarah gets a calm summary of everything that happened while she was with guests.
8. **Audit trail** — the third tab is an immutable, git-history-style log: what happened, why, which policy supported it, and who signed it off.

---

## The note (as requested in the brief)

### Which company and problem, and why

**Company:** Generator Hostels — a real, design-led European hostel group (~15 properties, London to Barcelona). Any modern hostel brand with lean front-desk teams fits; Generator is the archetype.

**Problem:** hostels sell *atmosphere*, but the people who create it — receptionists who double as event hosts, tour guides and therapists — spend their shifts context-switching between email, WhatsApp, OTA extranets, housekeeping radios and the PMS. Every interruption is stolen hospitality. This is worth solving because it attacks the core value driver of the business (guest experience → reviews → direct bookings), not a back-office cost line. And it's a great first-room agentic demo: multi-channel, multi-agent, real-time, and viscerally relatable to the people watching.

**Why this shape:** the wedge isn't "AI answers your email." It's *"your staff get their attention back, and you stay in control."* Hence the three deliberate pillars: specialised teammates rather than one chatbot; hard human-approval gates on anything guest-facing; and citations to the hostel's own policies on every recommendation (RAG with inspectable evidence), plus an immutable audit trail. That's what makes it enterprise-deployable rather than a toy.

### Assumptions I made

- A **scripted simulation** beats a live LLM for the first-room demo: deterministic, no API keys, no latency, and it demos the *operator experience* — which is the actual product. The agent runtime (LLM + RAG over policy docs + PMS/channel-manager integrations) is the obvious next slice, and the UI is built around the data contracts it would need (actions, citations, lifecycle states, audit entries).
- Hostel policies exist in *some* written form (SOPs, handbooks, wiki) that can be indexed for retrieval.
- Staff will tolerate an approval queue if it's calm and fast; they will not tolerate an AI that free-sends messages to guests.
- Integrations (Booking.com, WhatsApp Business, Cloudbeds/Mews PMS) are API-feasible — true in practice, but the real constraint is usually contract and rate-limit terms, not tech.
- One property, one language pair, one evening: enough to show the pattern; multi-property config and brand tone-of-voice packs are configuration, not architecture.

### What I'd ask in the first 15 minutes

1. Walk me through yesterday's evening shift — what interrupted your receptionist most, and which of those interruptions actually needed a human?
2. Which systems does the desk touch in one shift (PMS, channel manager, WhatsApp, email, ticketing), and which of them have APIs you already use?
3. Where do your policies actually live today — and how often do staff improvise instead of following them?
4. What's your bar for letting an AI *send* something to a guest? What would need to be true after 30 days of drafts-only for you to loosen it?
5. Who currently answers what happened when a guest complains — and how long does that take to reconstruct? (Audit trail as the manager's selfish reason to want this.)

---

## Tech

React 19 + TypeScript + Vite + Tailwind CSS 4. No backend; the whole scenario is a typed event timeline (`src/data/scenario.ts`) played by a small reducer engine (`src/state/engine.tsx`) against a policy knowledge base (`src/data/policies.ts`). Built with Cursor.

## How the production system would work

The demo is a scripted simulation, but the UI is built around the exact data contracts a real agent runtime would emit. One event's journey through that runtime:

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

Key properties: the model never touches write APIs directly (approval sits between proposal and execution); every handoff is structured JSON, so it's typed, testable and loggable; and every stage appends to the audit log.
