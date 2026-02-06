---
sidebar_position: 1
---

# Authentication

The auth system uses JWT-based authentication with token refresh.

## Location

```
src/features/auth/
├── api/
│   └── auth.api.ts          # API functions
├── hooks/
│   ├── useLogin.ts          # Login mutation
│   ├── useForgotPassword.ts # Password recovery
│   └── useResetPassword.ts  # Password reset
├── stores/
│   └── auth.store.ts        # Zustand auth state
└── index.ts
```

## Login Flow

1. User submits email and password on `/login`
2. `useLogin()` hook calls `POST /login`
3. Response is parsed for `accessToken`, `refreshToken`, and `user`
4. Tokens are stored in localStorage via `setTokens()`
5. Auth store is updated via `login()` action
6. User is redirected to `/users`

```typescript
// Usage in Login page
const { mutate: login, isPending } = useLogin();

login({ email, password }, {
  onSuccess: () => navigate('/users'),
  onError: (err) => showErrorToast('Login Failed', err.message),
});
```

## Token Storage

Tokens are stored in localStorage:

| Key | Value |
|-----|-------|
| `authToken` | Access token (JWT) |
| `refreshToken` | Refresh token |

**Helper functions** (`src/utils/storage.ts`):
- `setTokens(access, refresh)` -- Store both tokens
- `getAccessToken()` -- Retrieve access token
- `clearTokens()` -- Remove both tokens

## Token Refresh

The Axios response interceptor handles 401 errors automatically:

1. A 401 response triggers a refresh request to `POST /auth/refresh`
2. If successful, the new token is stored and the original request is retried
3. If the refresh fails, tokens are cleared and the user is redirected to `/login`

## Logout

```typescript
const logout = useLogoutAction();

// Clears Zustand state, removes localStorage tokens, redirects to /login
logout();
```

## Password Recovery

### Forgot Password

```typescript
const { mutate: forgotPassword } = useForgotPassword();

forgotPassword({ email, returnUrl: window.location.origin + '/change-password' });
// Sends POST /admin/forget-password/check-email
```

### Reset Password

```typescript
const { mutate: resetPassword } = useResetPassword();

resetPassword({ token, newPassword });
// Sends POST /admin/forget-password/change-password
```

### Change Password (In-App)

Authenticated users can change their password via the `ChangePasswordModal` component, accessible from the user menu in the Topbar.

## Auth Store

The Zustand store manages auth state with persistence:

```typescript
// Reading state
const user = useAuthUser();           // Current user object
const isAuth = useIsAuthenticated();  // Boolean flag

// The store auto-hydrates from localStorage on app load
```

**Stored user data:**
```typescript
interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  image: string | null;
}
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | User login |
| POST | `/logout` | User logout |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/admin/forget-password/check-email` | Send recovery email |
| POST | `/admin/forget-password/change-password` | Reset password with token |
