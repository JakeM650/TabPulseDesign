# TabPulse Design System Documentation

Welcome to the documentation for the TabPulse Design System. This framework is built for developers who want a sharp, high-contrast aesthetic with monospace fonts and clear layout structures.

---

## 1. Setup & Installation

### 1.1 Using Local Files
Since this project is hosted on GitHub, you can use it by copying the dist/ folder into your project or by cloning the repository.

#### Linking via HTML:
```html
<!-- Add the minified CSS to your <head> -->
<link rel="stylesheet" href="path/to/tabpulse/dist/tabpulse.min.css">
```

#### Importing via TypeScript/JavaScript:
```typescript
// Import the CSS file directly
import './path/to/tabpulse/dist/tabpulse.css';

// Import types for type-safe class generation
import { tpClasses } from './path/to/tabpulse/dist/types';
```

### 1.2 Global Reset & Aesthetics
- Fonts: All text defaults to 'Consolas', 'Courier New', monospace.
- Edges: border-radius: 0px is enforced globally.
- Scrollbars: Custom blocky scrollbars are applied to the body and all scrollable containers.
- Box Model: All elements use border-box.

---

## 2. Layout & Grid

### 2.1 Containers
- .tp-container: Main wrapper. Optimized for 400px width for terminal-style apps, but expands to full width on larger screens.

### 2.2 12-Column Grid (.tp-grid)
- .tp-grid-cols-1 to .tp-grid-cols-12: Defines the grid columns.
- .tp-col-span-1 to .tp-col-span-12: Defines column span for children.
- .tp-gap-1 to .tp-gap-4: Spacing between grid items (4px, 8px, 12px, 16px).

### 2.3 Flexbox & Rows
- .tp-flex, .tp-flex-col, .tp-flex-row: Basic flex utilities.
- .tp-items-center, .tp-justify-between, .tp-justify-center.
- .tp-row: Standard vertical margin (10px).
- .tp-row-inline: Center-aligned flex row with a 10px gap.
- .tp-divider-dashed: A dashed horizontal line for separating sections.

---

## 3. Buttons (.tp-btn)

### Sizes
- .tp-btn-sm (28px), .tp-btn-md (38px), .tp-btn-lg (48px).

### Colors & States
- .tp-btn-success (Green), .tp-btn-warning (Yellow), .tp-btn-danger (Red), .tp-btn-info (Blue).
- .tp-btn-outline-[color]: Transparent background with a colored border.
- .tp-btn-ghost: Borderless and transparent until hover.
- .tp-btn-loading: Adds a pulse animation and disables interaction.
- .tp-btn-close: A specialized 22x22px close button.

---

## 4. Form Elements

- .tp-label: High-contrast green labels (12px).
- .tp-input & .tp-select: Standard dark fields with green focus rings.
- .tp-input-number: Narrow width (70px) for numbers.
- .tp-select-auto: Content-width dropdown (min-width: 130px).
- .tp-check-row: Flex layout for checkboxes and their labels.
- Toggle Switch: A terminal-style toggle switch.
```html
<label class="tp-switch">
  <input type="checkbox">
  <span class="tp-switch-slider"></span>
</label>
```

---

## 5. Components

### 5.1 Content Containers
- .tp-card: A solid background box with a border.
- .tp-card-header: A header area with a title.
- .tp-collapsible: A toggleable section (add .expanded to show content).
- .tp-stats-bar: A horizontal bar for displaying multiple live metrics.

### 5.2 Terminal Features
- .tp-terminal-box: A black box for log output or code.
- .tp-terminal-line: An individual line of text.
- .tp-terminal-prompt: Adds a > cursor prefix to the line.
- .tp-table: A full-width terminal table with hover effects.
- Code Blocks: A dedicated block for syntax or configuration.
```html
<div class="tp-code-block">
  <code>const x = 10;</code>
</div>
```

### 5.3 Interactive Components
- Modals: Use .tp-modal-backdrop containing a .tp-modal.
- Tabs: .tp-tabs with .tp-tab-item (use .active for selection, .disabled to disable).
- Breadcrumbs: .tp-breadcrumb with .tp-breadcrumb-item for hierarchy navigation.
- Input Groups: .tp-input-group to combine text, inputs, and buttons.
- Pagination: Page navigation (.tp-pagination-item).
- Kbd: Keyboard shortcut styling (.tp-kbd).

---

## 6. Feedback & Indicators

- Badges: .tp-badge-success, .tp-badge-warning, .tp-badge-danger, .tp-badge-info, .tp-badge-muted.
- Progress Bars: .tp-progress (container) and .tp-progress-bar (inner fill).
- Status Indicators: .tp-status-active, .tp-status-paused, .tp-status-error.
- Spinners: .tp-spinner for terminal loading states.
- Toasts: Floating notifications (.tp-toast in a .tp-toast-container).

---

## 7. Colors & Typography

### Semantic Text Colors
- .tp-text-success: Green (Safe).
- .tp-text-warning: Yellow (Medium Warning).
- .tp-text-danger: Red (Critical Alert).
- .tp-text-muted: Dark grey (De-emphasized).

### Utility Classes
- Sizes: .tp-text-xs to .tp-text-xl.
- Weights: .tp-font-light (300) to .tp-font-bold (700).
- Tracking: .tp-tracking-wider and .tp-tracking-widest.
- Z-Index: .tp-z-max (9999) for modals and alerts.

---

## 8. Animations
- .tp-animate-flash: A green-to-red flash for system states.
- .tp-spin: Continuous rotation for loading indicators.

---

## 9. TypeScript Integration

Use the helper in styles/types.ts for clean, type-safe class generation:

```typescript
import { tpClasses } from './styles/types';

// Example: Large Danger Outline Button
const classes = tpClasses.btn('danger', 'lg', 'outline');
```

---

**Owned and maintained by Jake (https://github.com/JakeM650).**
**Licensed for Personal Use. Contact for Commercial Licensing.**

**Designed with ❤️ for Terminal Lovers.**
