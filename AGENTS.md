# Repository Guidelines

## Project Structure & Module Organization
This repository is a Next.js 16 App Router project written in TypeScript.

- `app/`: Routes, layouts, global styles, and API handlers (for example `app/api/webhooks/clerk/route.ts`).
- `components/public/`: Public-facing page sections.
- `components/ui/`: Reusable UI primitives.
- `convex/`: Backend schema/functions and generated Convex bindings in `convex/_generated/`.
- `lib/`: Shared utilities.
- `tests/`: Vitest setup and test files (`*.test.ts` / `*.test.tsx`).
- `public/`: Static assets (logos, SVGs, images).
- `plans/`: Planning and architecture notes.

Use the `@/` import alias for workspace-root imports (example: `@/components/public/Hero`).

## Build, Test, and Development Commands
- `npm run dev`: Start local development server at `http://localhost:3000`.
- `npm run build`: Build the production app.
- `npm run start`: Run the production build locally.
- `npm run lint`: Run ESLint (Next.js core-web-vitals + TypeScript config).
- `npm test`: Run Vitest in watch mode.
- `npm run test:ui`: Open Vitest UI.
- `npm run test:coverage`: Generate coverage reports (`text`, `json`, `html`).

## Coding Style & Naming Conventions
- Language: TypeScript with `strict` mode enabled.
- Components: `PascalCase` filenames and exports (example: `Navigation.tsx`).
- Variables/functions: `camelCase`; constants: `UPPER_SNAKE_CASE` when truly constant.
- Route folders: kebab-case unless Next.js dynamic route syntax is required.
- Keep imports organized and prefer `@/` over deep relative paths.
- Follow existing formatting in the file you edit; run `npm run lint` before opening a PR.

## Testing Guidelines
- Framework: Vitest + Testing Library + `jsdom`.
- Test location/pattern: `tests/**/*.test.{ts,tsx}`.
- Shared mocks and DOM setup live in `tests/setup.ts`.
- Add tests for new UI logic, utility behavior, and auth/theme-dependent rendering paths.

## Commit & Pull Request Guidelines
Current history uses short, direct commit subjects (for example, `initial code commit`). Continue with concise, imperative summaries under ~72 characters.

For pull requests:
- Explain what changed and why.
- Link related issues/tasks.
- Include screenshots or short recordings for UI changes.
- Note any required env/config changes and test/lint results.

## Security & Configuration Tips
- Keep secrets in `.env.local`; never commit real credentials.
- Use `.env.example` as the source of required variables when onboarding.
- Treat `convex/_generated/` as generated code: edit source files in `convex/` instead.
