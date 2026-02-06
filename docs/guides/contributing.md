---
sidebar_position: 1
---

# Contributing Guide

Guidelines for developers contributing to the Whistler Admin codebase.

## Development Setup

```bash
git clone <repository-url>
cd whistler-admin
npm install
cp .env.example .env   # Configure your API URL
npm run dev
```

## Branch Strategy

- `main` / `dev` -- Protected branches
- Create feature branches from `dev`
- Branch naming: `feature/<description>`, `fix/<description>`, `refactor/<description>`

## Code Standards

### File & Folder Naming

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `Button.tsx`, `CommunityForm.tsx` |
| Hooks | camelCase with `use` prefix | `useUsers.ts`, `useLogin.ts` |
| Types | camelCase with `.types.ts` | `community.types.ts` |
| Stores | camelCase with `.store.ts` | `auth.store.ts` |
| Utils | camelCase | `helper.tsx`, `storage.ts` |
| Constants | camelCase | `constant.ts`, `enums.ts` |

### Import Aliases

Always use `@/` path alias instead of relative paths:

```typescript
// Good
import { Button } from '@/components/button/Button';

// Avoid
import { Button } from '../../../components/button/Button';
```

### Component Structure

Follow this pattern for new components:

```typescript
// 1. Imports
import { useState } from 'react';

// 2. Types/Interfaces
interface Props {
  title: string;
  onAction: () => void;
}

// 3. Component
export function MyComponent({ title, onAction }: Props) {
  // State
  const [value, setValue] = useState('');

  // Handlers
  const handleSubmit = () => { ... };

  // Render
  return ( ... );
}
```

### Adding a New Feature

1. Create a feature directory under `src/features/<name>/`
2. Add types in `types/`
3. Add API hooks in `hooks/`
4. Add components in `components/`
5. Export from `index.ts`
6. Create the page in `src/pages/<name>/`
7. Add route in `src/routes/index.tsx`
8. Add sidebar navigation in `src/layouts/Sidebar.tsx`

### Adding a New API Hook

1. Define response types in the feature's `types/` directory
2. Create the hook in the feature's `hooks/` directory
3. Use generic hooks from `src/hooks/useApi.ts`:
   - `useGet` for queries
   - `usePost`, `usePut`, `usePatch`, `useDelete` for mutations
4. Add query invalidation on mutations
5. Export from the feature's `index.ts`

## Pre-commit Checks

Husky runs automatically on `git commit`:

1. **ESLint** -- Catches linting errors
2. **Vitest** -- Runs tests for staged files

If either check fails, the commit is blocked. Fix the issues and retry.

## Commit Messages

Use descriptive commit messages:

```
feat: Add user export functionality
fix: Resolve pagination reset on filter change
refactor: Extract community form into dedicated component
chore: Update dependencies
```

## Pull Requests

- Create PRs against the `dev` branch
- Include a description of changes
- Ensure all pre-commit checks pass
- Request review from at least one team member
