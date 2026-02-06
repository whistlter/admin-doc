---
sidebar_position: 3
---

# Testing Guide

## Test Stack

| Tool | Purpose |
|------|---------|
| Vitest | Test runner and assertions |
| Testing Library React | Component rendering and interaction |
| jsdom | Browser environment simulation |
| MSW (removed) | Previously used for API mocking |

## Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run coverage

# Run a specific test file
npx vitest src/components/button/Button.test.tsx
```

## Test File Convention

Test files are co-located with the components they test:

```
src/components/button/
├── Button.tsx
├── Button.test.tsx    # Test file next to component
└── constants.ts
```

## Pre-commit Hooks

Husky + lint-staged automatically runs on staged files before each commit:

1. **ESLint** -- Checks for linting errors
2. **Vitest** -- Runs relevant test files

If either fails, the commit is blocked.

## Test Configuration

Test setup is in `src/test/setup.ts`, which configures the testing environment (jsdom, global mocks, etc.).

## Manual Testing Checklist

### Authentication

- [ ] Login with valid credentials redirects to `/users`
- [ ] Login with invalid credentials shows error toast
- [ ] Forgot password sends recovery email
- [ ] Reset password with valid token works
- [ ] Reset password with expired/invalid token shows error
- [ ] Logout clears session and redirects to `/login`
- [ ] Accessing protected route without auth redirects to `/login`
- [ ] Accessing `/login` while authenticated redirects to `/`
- [ ] Token refresh works transparently on 401

### User Management

- [ ] Users list loads with pagination
- [ ] Search filters users by name or email
- [ ] Status filter shows only matching users
- [ ] Date range filter works correctly
- [ ] View user navigates to detail page
- [ ] Block user changes status and refreshes list
- [ ] Activate user changes status and refreshes list
- [ ] Reset password succeeds for valid user

### Community Management

- [ ] Communities list loads with pagination
- [ ] Search filters by community name
- [ ] Create community with all fields succeeds
- [ ] Create community without name shows validation error
- [ ] Create community without image shows backend error
- [ ] Edit community pre-fills all fields
- [ ] Edit community shows existing image preview
- [ ] Edit community shows correct owner in dropdown
- [ ] Edit community with visibility change works
- [ ] Suspend community changes status
- [ ] Activate suspended community works
- [ ] Delete community shows confirmation then removes from list
- [ ] Community detail page shows overview, members, posts tabs

### Components

- [ ] Table renders skeleton while loading
- [ ] Table renders data correctly on success
- [ ] Table action dropdown opens and closes
- [ ] Pagination navigates between pages
- [ ] File upload accepts JPG and PNG only
- [ ] File upload rejects files over 2MB
- [ ] File upload shows preview after selection
- [ ] Modal opens in center and side modes
- [ ] Modal closes on action completion
- [ ] Toast notifications appear and auto-dismiss
- [ ] Filter dropdown shows options and sub-options
- [ ] Active filter badges display and can be cleared

### Responsive Behavior

- [ ] Mobile restriction component blocks access on mobile devices
- [ ] Tables switch from table to card layout on mobile
- [ ] Pagination shows compact view on mobile
