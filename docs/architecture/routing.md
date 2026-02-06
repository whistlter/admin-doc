---
sidebar_position: 3
---

# Routing

Routing is handled by **React Router DOM v7** with route guards for authentication.

## Route Map

| Path | Page | Access |
|------|------|--------|
| `/login` | Login | Guest only |
| `/forgot-password` | Forgot Password | Guest only |
| `/change-password` | Reset Password | Guest only |
| `/` | Dashboard | Protected |
| `/users` | User Management | Protected |
| `/users/Details/:id` | User Detail | Protected |
| `/users/:userId/community/:communityId` | User Community Detail | Protected |
| `/community` | Community Management | Protected |
| `/community/Details/:id` | Community Detail | Protected |
| `/moderation` | Moderation | Protected |
| `/activity-logs` | Activity Logs | Protected |
| `/settings` | Settings (modal) | Protected |
| `*` | 404 Not Found | Public |

## Route Guards

### ProtectedRoute

Wraps all authenticated routes. Checks both Zustand state and localStorage for tokens.

```typescript
// src/routes/ProtectedRoute.tsx
function ProtectedRoute() {
  const isAuthenticated = useIsAuthenticated();
  const token = getAccessToken();

  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

### GuestRoute

Prevents authenticated users from accessing login/password pages.

```typescript
// src/routes/GuestRoute.tsx
function GuestRoute() {
  const isAuthenticated = useIsAuthenticated();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
```

## Layout Structure

Protected routes are wrapped in the `AppShell` layout:

```
AppShell
├── Sidebar          # Left navigation
├── Main Content
│   ├── Topbar       # Search bar + notifications + user menu
│   └── <Outlet />   # Page content rendered here
```

## Route Configuration

Routes are defined in `src/routes/index.tsx` and rendered via `createBrowserRouter`:

```typescript
const router = createBrowserRouter([
  // Guest routes (no layout)
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/change-password', element: <ResetPassword /> },
    ],
  },
  // Protected routes (with AppShell layout)
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/', element: <Dashboard /> },
          { path: '/users', element: <Users /> },
          { path: '/users/Details/:id', element: <UserDetailsPage /> },
          // ... more routes
        ],
      },
    ],
  },
  // Catch-all
  { path: '*', element: <NotFound /> },
]);
```

## Navigation

The **Sidebar** component renders navigation links for each section. The active route is highlighted based on the current path using React Router's `useLocation` hook.

The **Topbar** contains:
- A global search input (wired to `searchStore`)
- Notification bell (opens `NotificationModal`)
- User avatar menu (settings, change password, logout)
