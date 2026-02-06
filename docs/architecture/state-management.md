---
sidebar_position: 2
---

# State Management

The application uses three complementary approaches for state management:

## 1. Zustand (Client State)

Zustand stores manage client-side state that persists across navigation.

### Auth Store

**Location**: `src/features/auth/stores/auth.store.ts`

Manages authentication state with localStorage persistence.

```typescript
interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
}
```

**Actions:**
- `login(user, accessToken)` -- Set authenticated state
- `logout()` -- Clear state and tokens
- `hydrate()` -- Restore state from localStorage on app load

**Selectors:**
```typescript
// Use these in components:
const user = useAuthUser();
const isAuthenticated = useIsAuthenticated();
```

**Persistence:** Uses Zustand's `persist` middleware with `localStorage` (key: `"auth-storage"`).

### Search Store

**Location**: `src/stores/searchStore.ts`

Manages the global search bar state shared across pages.

```typescript
interface SearchState {
  searchTerm: string;
  placeholder: string;
}
```

**Actions:**
- `setSearchTerm(term)` -- Update search query
- `setPlaceholder(text)` -- Set context-aware placeholder text
- `clearSearch()` -- Reset search state

**Usage:** Each page sets its own placeholder on mount and reads `searchTerm` for filtering.

## 2. TanStack React Query (Server State)

All server data is managed through React Query. This provides:

- Automatic caching (5 min stale time, 10 min cache time)
- Background refetching on reconnect
- Automatic query invalidation after mutations
- Loading and error states

**Configuration**: `src/lib/react-query.ts`

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 minutes
      gcTime: 10 * 60 * 1000,         // 10 minutes
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});
```

**Pattern:** Feature hooks wrap generic API hooks which use React Query under the hood:

```
Component
  └── useUsers(page, pageSize, search)        // Feature hook
      └── useGet<PaginatedUsers>(key, url)    // Generic hook
          └── useQuery({ queryFn: api.get })  // React Query
```

## 3. React Context (UI State)

### Modal Context

**Provider**: `src/providers/ModalProvider.tsx`

Manages modal rendering across the app. Provides:

```typescript
const { openModal, closeModal, closeAll } = useModal();

// Open a modal
openModal(
  ({ close }) => <MyContent close={close} />,
  { type: 'side', width: 'w-[500px]' }
);
```

**Modal types:**
- `center` -- Centered dialog overlay
- `side` -- Slide-in panel from the right

## State Decision Guide

| State Type | Solution | Example |
|-----------|---------|---------|
| Auth/session data | Zustand (persisted) | User info, tokens |
| Global UI state | Zustand | Search bar term |
| Server data | React Query | Users list, communities |
| UI-only state | `useState` | Form inputs, dropdowns |
| Cross-component UI | React Context | Modal system |
