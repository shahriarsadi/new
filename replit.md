# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### Wedding Invitation Website (`artifacts/wedding`)
- **Route**: `/` (root)
- **Type**: React + Vite, presentation-first, no backend
- **Purpose**: Digital wedding invitation for Shahriar Sadi & Rida Hannan
- **Features**:
  - Fullscreen video intro (`.mov`) with Enter/Skip button and Unmute toggle
  - Animated transition to Islamic-aesthetic invitation page
  - Navy blue (#1a237e range) + rich gold (#c9a84c range) color scheme
  - Playfair Display & Cormorant Garamond Google Fonts
  - Islamic geometric SVG pattern background
  - Mughal arch frame around invitation content
  - Full wedding details: families, names, date, venue, RSVP
  - Live countdown timer to July 13, 2025 6 PM EST
  - SR monogram, gold shimmer text animation
  - Framer Motion staggered entrance animations

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
