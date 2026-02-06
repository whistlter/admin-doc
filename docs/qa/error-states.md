---
sidebar_position: 2
---

# Error States & Edge Cases

Reference for expected error behaviors across the application.

## Global Error Handling

### Network Errors

| Scenario | Expected Behavior |
|----------|------------------|
| No internet connection | Request fails, error toast or inline error |
| Request timeout (30s) | Request aborted, error toast |
| Server 500 error | Error toast with generic message |
| Server unreachable | Error toast, data not loaded |

### Authentication Errors

| Scenario | Expected Behavior |
|----------|------------------|
| Invalid credentials | Error toast: login failure message |
| Token expired (401) | Auto-refresh attempted, retry if successful |
| Refresh token expired | Redirected to `/login`, tokens cleared |
| Access protected route without auth | Redirected to `/login` |
| Access `/login` while authenticated | Redirected to `/` (dashboard) |

### API Error Responses

The backend returns errors in this format:

```json
{
  "message": "Error description",
  "status": "failed"
}
```

Error messages from the API are displayed in error toasts.

---

## Feature-Specific Error States

### Login

| Error | Message | Recovery |
|-------|---------|----------|
| Empty email | Frontend validation prevents submit | Fill in email |
| Empty password | Frontend validation prevents submit | Fill in password |
| Wrong credentials | API error toast | Correct credentials |
| Account locked | API error toast | Contact administrator |

### User Management

| Error | Message | Recovery |
|-------|---------|----------|
| User not found | Page shows error state | Navigate back to list |
| Block fails | "Suspension Failed" toast | Retry action |
| Activate fails | "Activation Failed" toast | Retry action |
| Password reset fails | Error toast | Retry action |

### Community Management

| Error | Message | Recovery |
|-------|---------|----------|
| Empty community name | "Community name is required" toast | Fill in name |
| Missing image (create) | Backend: "Community image is required" | Select an image |
| Missing image (edit) | Backend: "Community image is required" | Re-select an image |
| Create fails | "Failed to create community" toast | Fix fields and retry |
| Update fails | "Failed to update community details" toast | Fix fields and retry |
| Suspend fails | "Suspension Failed" toast | Retry |
| Delete fails | "Deletion Failed" toast | Retry |

### File Upload

| Error | Message | Recovery |
|-------|---------|----------|
| Wrong file type | "Only JPG and PNG images are allowed." | Select valid file type |
| File too large | "Maximum file size is 2MB." | Compress or use smaller file |
| Upload failure | "Upload failed. Please try again." | Retry upload |

---

## Edge Cases

### Pagination

| Scenario | Expected Behavior |
|----------|------------------|
| No data | Empty table with no rows |
| Single page of results | Pagination hidden or shows 1/1 |
| Navigating beyond last page | Should show last page |
| Search returns zero results | Empty table, no pagination |

### Search

| Scenario | Expected Behavior |
|----------|------------------|
| Empty search string | Shows all results |
| Search with special characters | Results filtered by exact match |
| Search term change | Resets to page 1 automatically |
| Clear search | Shows all results, resets to page 1 |

### Filters

| Scenario | Expected Behavior |
|----------|------------------|
| Status filter active | Badge displayed above table |
| Date range filter active | Badge with date range displayed |
| Clear filter | Badge removed, results reset, page resets to 1 |
| Multiple filters active | All badges shown, all filters applied |

### Modals

| Scenario | Expected Behavior |
|----------|------------------|
| Open side modal | Panel slides in from the right |
| Open center modal | Dialog appears centered with backdrop |
| Click backdrop | Modal behavior depends on component |
| Open new modal while one is open | Previous modal closes, new one opens |
| Confirmation action pending | Button shows loading spinner, disabled |
| Async action fails | Error toast, modal stays open |
| Async action succeeds | Success toast, modal closes |

### Session

| Scenario | Expected Behavior |
|----------|------------------|
| Page refresh while authenticated | Session restored from localStorage (Zustand hydration) |
| Multiple tabs open | Shared localStorage, auth state synced |
| Clear browser storage manually | Next API call triggers 401, redirect to login |

---

## Data Loading States

Every data-fetching page handles three states:

| State | UI |
|-------|----|
| **Loading** | Skeleton placeholders (animated pulse) |
| **Success** | Data rendered in table/cards |
| **Error** | Error message with details |

### Table Loading

When `loading={true}`, the Table component renders skeleton rows:
- Desktop: Animated placeholder rows matching column count
- Mobile: Animated placeholder cards
