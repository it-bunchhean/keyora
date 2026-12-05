---
name: add-feature
description: Use when adding a new feature to Keyora (products, cart, auth, checkout, orders, admin). Guides the plan, backend, frontend, and verification steps.
---

# Add a feature to Keyora

Follow these steps in order.

## 1. Clarify
- Restate the feature in one or two sentences.
- If requirements are unclear, ask up to 3 short questions before coding.

## 2. Plan
- List the files you will create or change in `backend/` and `frontend/`.
- List any new dependency and why it is needed. Wait for approval before installing.
- Keep the scope to this one feature.

## 3. Backend
- Add routes, controllers, and services in separate files under `backend/src/`.
- Validate all input and return `{ "data": ... }` or `{ "error": "..." }`.
- Use integer prices and recalculate totals on the server.
- Add any new environment variable to `backend/.env.example` (name only, no real values).

## 4. Frontend
- Add pages under `frontend/src/app/` and components under `frontend/src/components/`.
- Use Server Components by default and Tailwind for styling.
- Handle loading, empty, and error states.
- Call the backend through one shared API helper, not scattered fetch calls.

## 5. Verify
- Run `npm run lint` in the frontend and `npm run build` in the backend.
- Start both servers and test the feature manually or with a request.
- Fix any errors before reporting.

## 6. Report
Summarize: what was added, files changed, how to test it, and what is still missing. Do not commit unless asked.
