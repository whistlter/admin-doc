---
sidebar_position: 7
---

# Environment Configuration

## Environment Variables

The application requires the following environment variable:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Yes | Base URL for the backend API |

### Example `.env`

```env
VITE_API_BASE_URL=https://your-api.example.com/v1/
```

## Validation

Environment variables are validated at runtime using **Zod** in `src/config/env.ts`:

```typescript
import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url(),
});

export const env = envSchema.parse(import.meta.env);
```

If `VITE_API_BASE_URL` is missing or not a valid URL, the app will throw an error at startup.

## Vite Configuration

`vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': './src',
    },
  },
});
```

### Path Alias

The `@` alias maps to `./src`, configured in both Vite and TypeScript:

- `vite.config.ts` -- Resolves at build time
- `tsconfig.app.json` -- Resolves for IDE/type checking

## TypeScript Configuration

Key settings from `tsconfig.app.json`:

| Setting | Value |
|---------|-------|
| Target | ES2020 |
| Module | ESNext |
| JSX | react-jsx (automatic) |
| Strict | Enabled |
| Path alias | `@` -> `./src` |

## Build Output

Production builds are output to `dist/` via Vite. The build process:

1. Runs TypeScript type checking (`tsc -b`)
2. Bundles with Vite (Rollup under the hood)
3. Outputs optimized assets to `dist/`

## Deployment

The app includes a `vercel.json` for Vercel deployment with rewrite rules for SPA routing.
