---
sidebar_position: 4
---

# FormInput

A versatile form input component supporting multiple input types with icons and validation styling.

## Location

`src/components/inputs/FormInput.tsx`

## Usage

```tsx
import { FormInput } from '@/components/inputs/FormInput';
import { INPUT_TYPES } from '@/components/inputs/constants';

// Text input
<FormInput
  type={INPUT_TYPES.TEXT}
  placeholder="Enter name"
  value={name}
  onChange={setName}
/>

// Password with toggle visibility
<FormInput
  type={INPUT_TYPES.PASSWORD}
  placeholder="Enter password"
  value={password}
  onChange={setPassword}
/>

// Textarea
<FormInput
  type={INPUT_TYPES.TEXTAREA}
  placeholder="Enter description"
  value={description}
  onChange={setDescription}
/>

// Email
<FormInput
  type={INPUT_TYPES.EMAIL}
  placeholder="Enter email"
  value={email}
  onChange={setEmail}
/>
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `type` | `INPUT_TYPES` | Input type |
| `placeholder` | `string` | Placeholder text |
| `value` | `string` | Controlled value |
| `onChange` | `(value: string) => void` | Change handler |
| `disabled` | `boolean` | Disable the input |
| `maxLength` | `number` | Maximum character length |

## Input Types

| Type | Description |
|------|-------------|
| `TEXT` | Standard text input |
| `PASSWORD` | Password with visibility toggle |
| `EMAIL` | Email input |
| `NUMBER` | Numeric input |
| `TEXTAREA` | Multi-line text area |
| `SEARCH` | Search input with clear button |
| `SELECT` | Select dropdown |

## Features

- Password visibility toggle icon
- Search input with clear (X) button
- Left/right icon support
- Error state display
- Config-based validation and debouncing (via `inputConfig.ts`)
