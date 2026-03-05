This repository contains the **Investor Management Frontend**, a production‑oriented dashboard built with
[Next.js](https://nextjs.org) (App Router) and TypeScript. It was scaffolded via
[`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and adheres to
the project's frontend engineering standards (accessibility, performance, modularity).

## Features

- 😎 **Modern stack:** Next.js 16 App Router, React, Tailwind CSS, TanStack/Table.
- 📋 **Reusable components:** `DataTable` with filtering, sorting, pagination, and accessibility
  built as a standalone hook+component.
- 🎨 **Responsive layout:** feature-based folder structure, mobile-friendly navigation,
  light/dark mode support via Tailwind config.
- 🛡️ **Performance & optimization:** React Compiler safeguards, memoization, tree-shaking,
  dynamic imports for large UI pieces.
- 🔐 **Security practices:** strict TypeScript, sanitized inputs, no client‑side secrets,
  HttpOnly cookies expected.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   # or yarn / pnpm / bun
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) and start editing
   `src/app/dashboard/page.tsx` (or any other feature file).

> The app uses the new `Geist` font via `next/font`, which is automatically optimized.

### Scripts

| Command  | Description                                |
| -------- | ------------------------------------------ |
| `dev`    | Starts local dev server                    |
| `build`  | Produces a production build                |
| `start`  | Runs the built app (`npm run build` first) |
| `lint`   | Runs ESLint with zero‑warnings policy      |
| `format` | Applies Prettier formatting                |

## Architecture

- `app/`: Next.js App Router pages and layouts
- `components/`: feature and shared React components
- `lib/`: utilities and helpers (e.g. `cn`, hooks)
- `data/`: mock data used by dashboard during development

### Styling

Tailwind CSS is configured with custom design tokens. All styles use utility classes
and `clsx`/`cn` helpers. Dark mode is supported via the `class` strategy.

## Testing

- Unit and component tests are maintained alongside features (Jest + React Testing Library).
- E2E tests can be added using Playwright or Cypress; stable selectors are required.

## Deployment

Deploy to Vercel for seamless CDN, serverless functions, and automatic build
previews. Set `NEXT_PUBLIC_API_URL` and other runtime config via the dashboard.

Alternatively, use any Node.js host following the [Next.js deployment guide](https://nextjs.org/docs/app/building-your-application/deploying).

## Contribution

Pull requests should:

1. Follow our feature‑based architecture and naming conventions.
2. Include tests for new functionality and pass `npm run lint` with zero errors.
3. Provide performance and accessibility notes in the PR description.

Thanks for contributing! 🎉
