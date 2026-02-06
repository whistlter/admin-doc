---
sidebar_position: 1
---

# Button

A versatile button component with three style variants and loading state support.

## Location

`src/components/button/Button.tsx`

## Usage

```tsx
import { Button } from '@/components/button/Button';
import { BUTTON_TYPE } from '@/components/button/constants';

// Primary (default)
<Button onClick={handleClick}>Save</Button>

// Secondary
<Button variant={BUTTON_TYPE.SECONDARY} onClick={handleCancel}>Cancel</Button>

// Tertiary (destructive)
<Button variant={BUTTON_TYPE.TETIARY} onClick={handleDelete}>Delete</Button>

// With loading state
<Button loading={isPending}>Submitting...</Button>

// With icons
<Button leftIcon={AppIcons.plus_circle}>Create</Button>
<Button rightIcon={<ChevronRight />}>Next</Button>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary" \| "tetiary"` | `"primary"` | Visual style variant |
| `loading` | `boolean` | `false` | Shows spinner and disables button |
| `disabled` | `boolean` | `false` | Disables the button |
| `leftIcon` | `string \| ReactNode` | -- | Icon on the left side |
| `rightIcon` | `string \| ReactNode` | -- | Icon on the right side |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | HTML button type |
| `onClick` | `() => void` | -- | Click handler |
| `children` | `ReactNode` | -- | Button label |

## Variants

### Primary
Rose-500 background, white text. Used for main CTAs.

### Secondary
White background with gray border. Used for cancel/alternative actions.

### Tertiary
White background with red border. Used for destructive actions.
