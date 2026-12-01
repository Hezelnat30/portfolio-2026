    # portfolio-2026

Personal portfolio website with three pages: **Home**, **About**, and **Blog**. The design lives in Figma; this repository contains the frontend implementation.

A separate backend (Go + PostgreSQL) and a small admin dashboard under `/admin` are planned for managing blog posts, projects, and file uploads. Only the frontend is set up at this point.

## Tech Stack

Currently installed:

- **TanStack Start** – full-stack React framework (SSR, server functions)
- **TanStack Router** – type-safe, file-based routing in `src/routes`
- **TanStack Query** – data fetching and caching
- **Tailwind CSS v4** – styling
- **Nitro** – server adapter; the build output is a standalone Node server, suitable for Docker
- **ESLint + Prettier** – linting and formatting
- **TypeScript**, **Vite**

Planned, to be added when needed:

- **axios** – HTTP client for the Go API
- **React Hook Form + Zod** – forms and validation
- **Radix UI** – accessible primitives (dialogs, dropdowns) where needed
- **Zustand** – only if real client-side global state appears; server data is handled by TanStack Query and filters/pagination live in the URL

## Requirements

- Node.js 22+
- pnpm 8+

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The app runs at http://localhost:3000. Router and Query devtools are available in the bottom-right corner during development.

## Production Build

```bash
pnpm build
node .output/server/index.mjs
```

## Scripts

| Command        | Description                                  |
| -------------- | -------------------------------------------- |
| `pnpm dev`     | Start the dev server on port 3000            |
| `pnpm build`   | Build for production                         |
| `pnpm preview` | Preview the production build                 |
| `pnpm lint`    | Run ESLint                                   |
| `pnpm format`  | Format with Prettier and apply ESLint fixes  |
| `pnpm check`   | Check formatting without modifying files     |

## Project Structure

```
src/
├─ routes/                 # File-based routes (one file per page)
│  ├─ __root.tsx           # Root layout shared by all pages
│  └─ index.tsx            # "/" route
├─ integrations/
│  └─ tanstack-query/      # QueryClient setup and devtools
├─ router.tsx              # Router setup and SSR Query integration
├─ routeTree.gen.ts        # Auto-generated, do not edit
└─ styles.css              # Tailwind entry
```

Planned additions:

```
src/
├─ components/   # layout, home, about, blog, ui
├─ content/      # static content: career timeline, tech stack, socials, education
└─ api/          # API client and query options per resource
```

## Notes

- Internal imports can use the `#/` alias (defined under `imports` in `package.json`), e.g. `import { x } from '#/components/...'`.
- `routeTree.gen.ts` is regenerated automatically whenever files in `src/routes` change.
- The installed Nitro version is a beta (`3.0.x-beta`). Review before deploying to production.

This project was scaffolded with:

```bash
npx @tanstack/cli@latest create portfolio-2026 \
  --framework React --package-manager pnpm \
  --add-ons tanstack-query --toolchain eslint --deployment nitro \
  --no-examples -y
```
