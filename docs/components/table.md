---
sidebar_position: 2
---

# Table

A responsive data table component with action dropdowns, status badges, and skeleton loading.

## Location

`src/components/table/Table.tsx`

## Usage

```tsx
import { Table } from '@/components/table/Table';
import type { TableColumn, TableAction } from '@/components/table/types';

const columns: TableColumn<UserRowDTO>[] = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'status', header: 'Status' },
];

const actions: TableAction<UserRowDTO>[] = [
  {
    label: 'View',
    icon: AppIcons.eyeOpen,
    onClick: (row) => navigate(`/users/${row.id}`),
  },
  {
    label: 'Delete',
    icon: AppIcons.delete_red,
    danger: true,
    onClick: (row) => handleDelete(row.id),
  },
];

<Table data={users} columns={columns} actions={actions} loading={isLoading} />
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `data` | `T[]` | Array of row objects (must have `id` and `status`) |
| `columns` | `TableColumn<T>[]` | Column definitions |
| `actions` | `TableAction<T>[]` | Row action menu items |
| `loading` | `boolean` | Show skeleton loader |

## Column Definition

```typescript
interface TableColumn<T> {
  key: keyof T;           // Object key to display
  header: string;         // Column header text
  render?: (row: T) => ReactNode;  // Custom cell renderer (optional)
}
```

## Action Definition

```typescript
interface TableAction<T> {
  label: string;
  icon: string;
  onClick: (row: T) => void;
  danger?: boolean;                    // Red text styling
  getLabel?: (row: T) => string;       // Dynamic label per row
  getIcon?: (row: T) => string;        // Dynamic icon per row
  getDanger?: (row: T) => boolean;     // Dynamic danger state per row
}
```

Dynamic getters (`getLabel`, `getIcon`, `getDanger`) allow actions to change based on row state. For example, showing "Suspend" for active users and "Activate" for blocked users.

## Features

- **Responsive**: Renders as a table on desktop, cards on mobile
- **Action Dropdown**: Three-dot menu with dynamic positioning
- **Status Badges**: Automatic color coding based on status value
- **Skeleton Loading**: Animated placeholders while data loads
- **Column Enums**: Pre-defined column keys via `TableEnum.tsx`
