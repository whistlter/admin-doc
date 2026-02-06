---
sidebar_position: 1
---

# Axios Setup

The API layer is built on a configured Axios instance with request/response interceptors.

## Location

`src/lib/axios.ts`

## Configuration

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,  // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## Request Interceptor

Every request automatically includes the auth token:

```typescript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## Response Interceptor

Handles token expiration and refresh:

1. On **401 response**, attempts to refresh the token via `POST /auth/refresh`
2. If refresh succeeds, stores the new token and **retries the original request**
3. If refresh fails, clears all tokens and redirects to `/login`

```
Request → 401 → Refresh Token → Retry Original Request
                      ↓ (failed)
              Clear tokens → Redirect /login
```

## Available Methods

The Axios instance exposes typed methods:

```typescript
api.get<T>(url, config?)
api.post<T>(url, data?, config?)
api.put<T>(url, data?, config?)
api.patch<T>(url, data?, config?)
api.delete<T>(url, config?)
api.upload<T>(url, file, onProgress?)  // Multipart file upload
```

## File Upload

For multipart uploads (e.g., community images):

```typescript
const formData = new FormData();
formData.append('image', file);
formData.append('title', 'My Community');

api.post('/admin/community/create', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
```
