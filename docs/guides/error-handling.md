---
sidebar_position: 2
---

# Error Handling

How errors are handled across the application.

## Architecture

The application has multiple layers of error handling:

```
Component Layer       → Try/catch in handlers, toast notifications
React Query Layer     → Retry logic, error states, onError callbacks
Axios Interceptor     → 401 auto-refresh, global error interception
React Error Boundary  → Catches render errors, shows fallback UI
```

## Axios Error Handling

### Response Interceptor

Located in `src/lib/axios.ts`, the interceptor handles:

1. **401 Unauthorized** -- Attempts token refresh, retries the request
2. **All other errors** -- Passes error through to the calling code

```
Request → Response Error?
  ├── 401 → Refresh Token → Retry Request
  │           └── Refresh Failed → Clear tokens → Redirect /login
  └── Other → Error passed to React Query / component
```

### Timeout

All requests have a 30-second timeout. If exceeded, the request is aborted and an error is thrown.

## React Query Error Handling

### Default Retry Behavior

| Type | Retries |
|------|---------|
| Queries | 2 retries |
| Mutations | 1 retry |

### Error States in Components

```typescript
const { data, isLoading, isError, error } = useUsers(page, pageSize);

if (isError) {
  return <div className="text-red-600">{error?.message ?? "Failed to load"}</div>;
}
```

### Mutation Error Handling

```typescript
const { mutate } = useCreateCommunity();

mutate(data, {
  onSuccess: () => {
    showSuccessToast("Created", "Community created successfully.");
    close();
  },
  onError: (err) => {
    showErrorToast("Failed", "Could not create community.");
    console.error(err);
  },
});
```

## Toast Notifications

All user-facing errors are displayed via toast notifications:

```typescript
import { showErrorToast } from '@/components/common/toastUtils';

showErrorToast("Title", "Description of what went wrong");
```

Toasts appear in the top-right corner and auto-dismiss.

## Error Boundary

`src/components/common/ErrorBoundary.tsx` wraps the entire app and catches unhandled render errors:

- Displays a fallback UI with an error message
- Provides a "Reload" button to recover
- Prevents the entire app from crashing on component errors

## Form Validation Errors

Form-level validation uses `showErrorToast` for inline feedback:

```typescript
if (!name.trim()) {
  showErrorToast("Validation Error", "Community name is required");
  return;
}
```

Backend validation errors (e.g., "Community image is required") are returned in the API response and displayed via the mutation's `onError` callback.

## Common Error Scenarios

| Scenario | Handling |
|----------|---------|
| API returns 401 | Auto token refresh → retry or redirect to login |
| API returns 4xx/5xx | Error toast via onError callback |
| Network offline | Request fails, error state shown |
| Request timeout | Aborted after 30s, error passed through |
| Render crash | Error boundary catches, shows fallback |
| Form validation fail | Toast notification with specific message |
| File upload invalid | Inline error message below upload zone |
