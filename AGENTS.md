# AGENTS.md

## Project
Keyora is an ecommerce platform selling laptop accessories (keyboards, mice, desk setups).

## Structure
- `frontend/`: Next.js (App Router), TypeScript, Tailwind CSS. Runs on port 3000.
- `backend/`: Express, TypeScript. Runs on port 5000.
- Planned later: PostgreSQL with Prisma or Drizzle. Do not add it until asked.

## Commands
- Frontend: `cd frontend && npm install && npm run dev`
- Backend: `cd backend && npm install && npm run dev`
- Lint frontend: `cd frontend && npm run lint`
- Build backend: `cd backend && npm run build`

## Working rules
- Do one task at a time. Do only what was asked, nothing extra.
- Before large changes, state a short plan, then implement.
- Ask before adding any new dependency, and say why it is needed.
- Never read, print, edit, or commit `.env` files. Use `.env.example` for documenting variables.
- Never hardcode secrets, API keys, or passwords.
- Do not run git commit, push, or destructive commands (such as deleting files or resetting the database) unless asked.
- After changes, run lint and build, fix errors, and report anything you could not verify.

## Code style
- TypeScript everywhere. No `any` unless there is a clear reason.
- Small files and functions, clear names, no dead code or unused imports.
- Frontend: Server Components by default; use Client Components only when interactivity is needed. Style with Tailwind.
- Backend: separate routes, controllers, and services. Validate all request input. Return consistent JSON: `{ "data": ... }` on success and `{ "error": "message" }` on failure.
- Use the correct HTTP status codes.

## Ecommerce rules
- Store prices as integers in the smallest currency unit (for example cents), never floats.
- Never trust prices or totals sent from the client. Recalculate on the server.
- Never store card details. Payments go through a payment provider.
- Check stock on the server before creating an order.
- Hash passwords. Never log personal or payment data.

## When finishing a task
Reply with: what changed, which files were touched, how to run or test it, and any follow-up needed. Keep it short.
