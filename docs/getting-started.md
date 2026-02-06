---
sidebar_position: 2
---

# Getting Started

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd whistler-admin

# Install dependencies
npm install
```

## Environment Setup

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://your-api-url.com/v1/
```

The `VITE_API_BASE_URL` must be a valid URL. It is validated at runtime using Zod (see `src/config/env.ts`).

## Development

```bash
# Start the dev server
npm run dev
```

The app runs on `http://localhost:5173` by default (Vite).

## Build

```bash
# Type-check and build for production
npm run build

# Preview the production build
npm run preview
```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run coverage
```

## Linting

```bash
npm run lint
```

ESLint is configured with TypeScript-aware rules. Pre-commit hooks (via Husky + lint-staged) automatically lint and test staged files.

## Project Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest test suite |
| `npm run coverage` | Generate test coverage report |

## Path Aliases

The project uses `@` as a path alias for `src/`:

```typescript
// Instead of:
import { Button } from '../../../components/button/Button';

// Use:
import { Button } from '@/components/button/Button';
```

This is configured in both `vite.config.ts` and `tsconfig.app.json`.
