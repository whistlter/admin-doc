---
sidebar_position: 5
---

# Pagination

A responsive pagination component with page numbers, ellipsis, and navigation arrows.

## Location

```
src/components/pagination/
├── Pagination.tsx      # UI component
└── usePagination.ts    # Pagination logic hook
```

## Usage

```tsx
import { Pagination } from '@/components/pagination/Pagination';

<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={setPage}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `currentPage` | `number` | -- | Current active page |
| `totalPages` | `number` | -- | Total number of pages |
| `onPageChange` | `(page: number) => void` | -- | Callback when page changes |
| `siblingCount` | `number` | `1` | Number of sibling pages to show |

## Features

- **Responsive**: Full page numbers on desktop, compact indicator on mobile
- **Ellipsis**: Shows `...` when pages are skipped
- **Previous/Next**: Arrow navigation buttons
- **Disabled states**: First/last page disables respective arrows
- **ARIA labels**: Accessible pagination
