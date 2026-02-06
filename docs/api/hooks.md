---
sidebar_position: 2
---

# API Hooks

Generic React Query hooks that wrap Axios calls and provide automatic caching, loading states, and cache invalidation.

## Location

`src/hooks/useApi.ts`

## Hooks

### `useGet<T>(key, url, options?)`

Fetches data with automatic caching.

```typescript
const { data, isLoading, isError, error } = useGet<PaginatedUsers>(
  ['users', page.toString()],
  `/admin/users?page=${page}`,
  { staleTime: 2 * 60 * 1000 }
);
```

| Param | Type | Description |
|-------|------|-------------|
| `key` | `string[]` | React Query cache key |
| `url` | `string` | API endpoint |
| `options` | `UseQueryOptions` | React Query options (staleTime, enabled, etc.) |

### `usePost<T, V>(url, options?)`

Creates a mutation for POST requests.

```typescript
const { mutate, isPending } = usePost<UserApi, CreateUserPayload>(
  '/admin/users',
  { onSuccess: () => queryClient.invalidateQueries(['users']) }
);

mutate(payload);
```

### `usePut<T, V>(url, options?)`

Creates a mutation for PUT requests.

```typescript
const { mutate } = usePut<UserApi, UpdatePayload>(
  `/admin/users/${id}`
);
```

### `usePatch<T, V>(url, options?)`

Creates a mutation for PATCH requests.

```typescript
const { mutateAsync } = usePatch<ApiResponse, StatusPayload>(
  `/admin/users/${id}/status/${status}`
);
```

### `useDelete<T>(url, options?)`

Creates a mutation for DELETE requests.

```typescript
const { mutate } = useDelete(`/admin/users/${id}`);
```

## How Feature Hooks Use Generic Hooks

Feature-specific hooks wrap these generic hooks with domain logic:

```
useUsers(page, pageSize, search)              // Feature hook
  └── useGet<PaginatedUsers>(key, url)        // Generic hook
      └── useQuery({ queryFn: api.get(url) }) // React Query

useCreateCommunity()                          // Feature hook
  └── useMutation({ mutationFn: ... })        // Direct React Query (for FormData)
```

## Query Invalidation

After mutations, related queries are automatically invalidated to refresh data:

```typescript
useMutation({
  mutationFn: (data) => api.post(url, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['communities'] });
  },
});
```

## Default Configuration

From `src/lib/react-query.ts`:

| Option | Value |
|--------|-------|
| Stale time | 5 minutes |
| Cache time (gcTime) | 10 minutes |
| Query retries | 2 |
| Mutation retries | 1 |
| Refetch on window focus | Disabled |
| Refetch on reconnect | Enabled |
