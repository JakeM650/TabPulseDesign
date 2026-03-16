# TabPulse Design System

A class-based CSS system inspired by the "Dark DOS-Terminal" aesthetic.

## Installation

Import the main stylesheet in your entry point:

```typescript
import './styles/main.css';
```

## Core Features

### 1. Grid System (`tp-grid`)
A flexible 12-column grid system with Tailwind-like syntax.
- `tp-grid-cols-1`, `tp-grid-cols-2`, ..., `tp-grid-cols-12`
- `tp-col-span-1`, `tp-col-span-2`, ..., `tp-col-span-12`
- `tp-gap-1` to `tp-gap-4`

### 2. Buttons (`tp-btn`)
Blocky, high-contrast buttons with three sizes.
- **Colors:** `tp-btn-success`, `tp-btn-warning`, `tp-btn-danger`, `tp-btn-info`
- **Sizes:** `tp-btn-sm`, `tp-btn-md`, `tp-btn-lg`

### 3. Forms
- `tp-label`: Primary green labels.
- `tp-input`: Dark, outlined inputs.
- `tp-select`: Consistent select dropdowns.
- `tp-check-row`: Flex row for checkboxes.

### 4. Components
- `tp-stats-bar`: Segmented bar for live data.
- `tp-collapsible`: Collapsible sections (toggle `expanded` class).
- `tp-status`: State indicators (active, paused, error).
- `tp-tooltip`: Fixed positioning tooltips.

### 5. Utilities
Tailwind-style utility classes for rapid development:
- `tp-w-full`, `tp-hidden`, `tp-block`
- `tp-mb-1` to `tp-mb-4` (margin-bottom)
- `tp-p-1` to `tp-p-4` (padding)
- `tp-flex`, `tp-items-center`, `tp-justify-between`

## TypeScript Usage

For better DX, you can use these classes with `clsx` or `tailwind-merge`:

```typescript
import { clsx } from 'clsx';

const MyButton = ({ color = 'success', size = 'md' }) => (
  <button className={clsx('tp-btn', `tp-btn-${color}`, `tp-btn-${size}`)}>
    Execute
  </button>
);
```
