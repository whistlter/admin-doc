---
sidebar_position: 3
---

# Modal System

A context-based modal system supporting center dialogs and side panels.

## Location

```
src/providers/ModalProvider.tsx    # Context provider
src/components/modal/
├── Modal.tsx                     # Modal wrapper
├── ModalContainer.tsx            # Portal container
├── ActionModal.tsx               # Confirmation dialog
├── ChangePasswordModal.tsx       # Password change form
├── DateRangeModal.tsx            # Date picker dialog
├── NotificationModal.tsx         # Notifications sidebar
├── StatusFilterModal.tsx         # Status filter
├── IndustryFilterModal.tsx       # Industry filter
└── index.ts                     # Exports (useModal, etc.)
```

## Setup

The `ModalProvider` must wrap your app (already configured in `main.tsx`):

```tsx
<ModalProvider>
  <App />
</ModalProvider>
```

## Usage

```tsx
import { useModal } from '@/components/modal';

function MyComponent() {
  const { openModal } = useModal();

  // Center modal
  openModal(
    ({ close }) => <ActionModal close={close} title="Confirm" />,
    { type: 'center' }
  );

  // Side panel
  openModal(
    ({ close }) => <CommunityForm close={close} />,
    { type: 'side', width: 'w-[500px]' }
  );
}
```

## API

### `useModal()`

Returns:

| Method | Description |
|--------|-------------|
| `openModal(content, options?)` | Open a modal. `content` receives `{ close }` |
| `closeModal(id)` | Close a specific modal by ID |
| `closeAll()` | Close all open modals |

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `type` | `"center" \| "side"` | `"center"` | Modal display type |
| `width` | `string` | -- | Tailwind width class for side modals |

## ActionModal

A pre-built confirmation dialog for destructive actions.

```tsx
<ActionModal
  close={close}
  icon={{
    eclipse: AppIcons.eclipseRed,
    icon: AppIcons.suspendedUserRed,
  }}
  title="Suspend this user?"
  description="This will prevent the user from accessing the platform."
  primaryLabel="Suspend"
  primaryIntent="danger"
  buttonVariant={BUTTON_TYPE.TETIARY}
  showLoader
  onPrimaryAction={async () => {
    await suspendUser(userId);
    close();
  }}
/>
```

### ActionModal Props

| Prop | Type | Description |
|------|------|-------------|
| `close` | `() => void` | Close the modal |
| `icon` | `{ eclipse, icon }` | Background and foreground icon |
| `title` | `string` | Dialog title |
| `description` | `string` | Explanatory text |
| `primaryLabel` | `string` | Action button text |
| `primaryIntent` | `"default" \| "danger"` | Button color intent |
| `buttonVariant` | `BUTTON_TYPE` | Button style variant |
| `showLoader` | `boolean` | Show loading state on action |
| `onPrimaryAction` | `() => Promise<void>` | Async action handler |
