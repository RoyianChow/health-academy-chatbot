# Nutrition Chatbot

Standalone chatbot rebuild for the Health Academy migration.

## Why this exists

This folder is intentionally isolated from the main app so the chatbot can be rebuilt and tested on its own before it is merged into the new site. The implementation mirrors the new stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Server route handlers
- Adapter-based user and course context wiring

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Preferred setup:

1. Copy `.env.example` to `.env.local`
2. Add `OPENAI_API_KEY`
- If `OPENAI_API_KEY` is not set, the chatbot still runs with a local fallback reply so the UI and routing can be tested.

## Integration points

The pieces intended for future merge work are:

- `lib/chat/user-context.ts`
  Replace the mock resolver with Better Auth session data.
- `lib/chat/course-context.ts`
  Replace the mock course catalog with Prisma or DAL-driven course access.
- `lib/chat/store.ts`
  Replace the file store with Prisma-backed chat history if needed.
- `components/chat/floating-chat.tsx`
  Accepts user and course context props, so the host site can route real data into the widget.

## Current behavior

- Floating chat launcher in the bottom-right corner
- Multi-thread conversations with create, rename, delete, clear, and export
- Per-user history persistence in `storage/chat-sessions.json`
- Course-aware prompting across accessible courses
- Optional focus on one course inside the chat panel
- Local chat preferences for mode, tone, response style, PDF routing, and strict source mode
- Source-aware answers with course/PDF badges and suggested follow-up actions
- Safety guardrails for higher-risk nutrition and symptom language
- Up to 3 PDF attachments per turn with one-turn text extraction
