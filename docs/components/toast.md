---
sidebar_position: 8
---

# Toast Notifications

Toast notifications for success and error feedback using React Hot Toast.

## Location

```
src/components/common/
├── CustomToast.tsx     # Toast styling component
└── toastUtils.tsx      # Helper functions
```

## Usage

```tsx
import { showSuccessToast, showErrorToast } from '@/components/common/toastUtils';

// Success notification
showSuccessToast("User Updated", "The user profile has been saved.");

// Error notification
showErrorToast("Update Failed", "Could not save user profile.");
```

## API

### `showSuccessToast(title, message)`

Shows a green success toast in the top-right corner.

| Param | Type | Description |
|-------|------|-------------|
| `title` | `string` | Bold heading text |
| `message` | `string` | Description text |

### `showErrorToast(title, message)`

Shows a red error toast in the top-right corner.

| Param | Type | Description |
|-------|------|-------------|
| `title` | `string` | Bold heading text |
| `message` | `string` | Description text |

## Setup

The `<Toaster />` component is rendered in `main.tsx` to enable toast rendering:

```tsx
import { Toaster } from 'react-hot-toast';

<Toaster position="top-right" />
```
