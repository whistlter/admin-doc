---
sidebar_position: 7
---

# FilterDropdown

A dropdown component for applying filters with support for nested sub-options.

## Location

```
src/components/filter/
├── FilterDropdown.tsx   # Dropdown component
└── types.ts             # FilterOption types
```

## Usage

```tsx
import { FilterDropdown } from '@/components/filter/FilterDropdown';
import type { FilterOption } from '@/components/filter/types';

const filterOptions: FilterOption[] = [
  {
    label: "Status",
    value: "status",
    icon: AppIcons.lightning,
    subOptions: [
      { label: "Active", value: "active", isSelected: false },
      { label: "Inactive", value: "inactive", isSelected: false },
    ],
  },
  {
    label: "Date",
    value: "date",
    icon: AppIcons.calendar,
  },
];

<FilterDropdown
  options={filterOptions}
  onSelect={(option) => handleFilterSelect(option)}
  onSubOptionSelect={(parent, sub) => handleSubSelect(parent, sub)}
/>
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `options` | `FilterOption[]` | Available filter options |
| `onSelect` | `(option: FilterOption) => void` | Called when a top-level option is selected |
| `onSubOptionSelect` | `(parent, sub) => void` | Called when a sub-option is selected |

## FilterOption Type

```typescript
interface FilterOption {
  label: string;
  value: string;
  icon?: string;
  subOptions?: {
    label: string;
    value: string;
    isSelected?: boolean;
  }[];
}
```

## Usage Pattern

Filters are typically used alongside tables. Active filters are shown as removable badges above the table:

```tsx
// Active filter badge
{statusFilter !== 'all' && (
  <div className="flex items-center gap-2 px-3 py-2 bg-pink-50 rounded-lg">
    <span className="capitalize">{statusFilter}</span>
    <button onClick={() => setStatusFilter('all')}>
      <img src={AppIcons.x} alt="Clear" />
    </button>
  </div>
)}
```
