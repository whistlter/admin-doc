---
sidebar_position: 1
---

# Project Structure

The codebase uses a **feature-based architecture** where each domain module is self-contained.

## Directory Overview

```
src/
├── App.tsx                    # Root component with router
├── main.tsx                   # Entry point with providers
├── index.css                  # Global styles (Tailwind)
│
├── routes/                    # Routing configuration
│   ├── index.tsx              # Route definitions
│   ├── ProtectedRoute.tsx     # Auth guard (redirects to /login)
│   └── GuestRoute.tsx         # Unauthenticated-only guard
│
├── layouts/                   # Layout shells
│   ├── AppShell.tsx           # Main layout (sidebar + topbar + content)
│   ├── Sidebar.tsx            # Navigation sidebar
│   └── Topbar.tsx             # Top bar with search & notifications
│
├── features/                  # Domain modules
│   ├── auth/                  # Authentication
│   ├── users/                 # User management
│   ├── communities/           # Community management
│   └── moderation/            # Content moderation
│
├── pages/                     # Route-level page components
│   ├── dashboard/
│   ├── login/
│   ├── users/
│   ├── communities/
│   ├── moderation/
│   ├── activity-logs/
│   └── not-found/
│
├── components/                # Shared UI components
│   ├── button/
│   ├── table/
│   ├── inputs/
│   ├── modal/
│   ├── pagination/
│   ├── filter/
│   ├── select/
│   ├── dropdown/
│   ├── fileUpload/
│   ├── activityLog/
│   └── common/               # Loader, ErrorBoundary, Toast, Portal
│
├── hooks/                     # Generic hooks
│   └── useApi.ts              # useGet, usePost, usePut, useDelete, usePatch
│
├── lib/                       # Library configuration
│   ├── axios.ts               # Axios instance + interceptors
│   └── react-query.ts         # TanStack Query client config
│
├── stores/                    # Zustand stores
│   └── searchStore.ts         # Global search state
│
├── providers/                 # React context providers
│   ├── ModalProvider.tsx      # Modal system provider
│   └── modal.types.ts
│
├── utils/                     # Utility functions
│   ├── storage.ts             # Token storage (localStorage)
│   ├── helper.tsx             # formatDate, formatNumber, statusToColor
│   └── logger.ts              # Logging utility
│
├── config/
│   └── env.ts                 # Environment variable validation (Zod)
│
├── constants/
│   ├── constant.ts            # AppIcons (60+ SVG icon imports)
│   ├── actions.tsx            # Action label strings
│   └── enums.ts               # Status enums
│
└── types/
    └── pagination.types.ts    # Shared pagination types
```

## Feature Module Pattern

Each feature module under `src/features/` follows a consistent structure:

```
features/<feature>/
├── api/          # API functions (optional, some use hooks directly)
├── hooks/        # React Query hooks for data fetching & mutations
├── types/        # TypeScript types, DTOs, and mappers
├── components/   # Feature-specific UI components
├── stores/       # Zustand stores (if needed)
└── index.ts      # Public exports
```

### Separation of Concerns

- **Pages** (`src/pages/`) -- Compose features into full page views, handle layout and action wiring
- **Features** (`src/features/`) -- Encapsulate domain logic, API calls, types, and specialized components
- **Components** (`src/components/`) -- Reusable, domain-agnostic UI building blocks

## Entry Point

`src/main.tsx` wraps the app with required providers:

```
QueryClientProvider (React Query)
  └── ModalProvider (Modal system)
      └── Toaster (React Hot Toast)
          └── MobileRestriction
              └── ErrorBoundary
                  └── App (Router)
```
