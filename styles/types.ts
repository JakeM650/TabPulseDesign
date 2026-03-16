/**
 * TabPulse Design System Types
 * Use these types to ensure type safety when working with the CSS system.
 */

export type TpBtnColor = 'success' | 'warning' | 'danger' | 'info';
export type TpBtnSize = 'sm' | 'md' | 'lg';

export type TpGridCols = 1 | 2 | 3 | 4 | 6 | 12;
export type TpColSpan = 1 | 2 | 3 | 4 | 6 | 12;

export type TpStatusType = 'active' | 'paused' | 'error';

export type TpBtnVariant = 'solid' | 'outline' | 'ghost';

export const tpClasses = {
  btn: (color: TpBtnColor = 'success', size: TpBtnSize = 'md', variant: TpBtnVariant = 'solid', loading: boolean = false) => {
    const base = `tp-btn tp-btn-${color} tp-btn-${size}`;
    const varClass = variant === 'outline' ? `tp-btn-outline tp-btn-outline-${color}` : variant === 'ghost' ? 'tp-btn-ghost' : '';
    const loadClass = loading ? 'tp-btn-loading' : '';
    return `${base} ${varClass} ${loadClass}`.trim();
  },
  
  link: (color: 'info' | 'success' = 'info') => color === 'info' ? 'tp-link' : `tp-link tp-link-${color}`,

  text: {
    xs: 'tp-text-xs', sm: 'tp-text-sm', base: 'tp-text-base', lg: 'tp-text-lg', xl: 'tp-text-xl',
    bold: 'tp-font-bold', semibold: 'tp-font-semibold', normal: 'tp-font-normal',
    trackingWider: 'tp-tracking-wider', uppercase: 'tp-uppercase'
  },
  
  grid: (cols: TpGridCols = 1, gap: 1 | 2 | 3 | 4 = 2) => 
    `tp-grid tp-grid-cols-${cols} tp-gap-${gap}`,
  
  colSpan: (span: TpColSpan) => `tp-col-span-${span}`,
  
  status: (type: TpStatusType) => `tp-status tp-status-${type}`,
  
  badge: (color: TpBtnColor | 'muted' = 'success') => `tp-badge tp-badge-${color}`,
  
  progress: (color: TpBtnColor = 'success') => ({
    container: 'tp-progress',
    bar: `tp-progress-bar tp-progress-bar-${color}`
  }),

  terminal: {
    box: 'tp-terminal-box',
    line: 'tp-terminal-line',
    prompt: 'tp-terminal-prompt'
  },

  table: {
    container: 'tp-table-container',
    table: 'tp-table'
  },

  modal: {
    backdrop: 'tp-modal-backdrop',
    content: 'tp-modal',
    header: 'tp-modal-header',
    body: 'tp-modal-body',
    footer: 'tp-modal-footer'
  },

  tabs: {
    container: 'tp-tabs',
    item: (active: boolean = false) => `tp-tab-item ${active ? 'active' : ''}`.trim()
  },

  breadcrumb: {
    container: 'tp-breadcrumb',
    item: 'tp-breadcrumb-item'
  },

  inputGroup: {
    container: 'tp-input-group',
    text: 'tp-input-group-text',
    btn: 'tp-input-group-btn'
  },

  kbd: 'tp-kbd',
  
  toast: {
    container: 'tp-toast-container',
    toast: 'tp-toast'
  },
  
  pagination: {
    container: 'tp-pagination',
    item: (active: boolean = false, disabled: boolean = false) => 
      `tp-pagination-item ${active ? 'active' : ''} ${disabled ? 'disabled' : ''}`.trim()
  },
  
  codeBlock: 'tp-code-block',
  
  switch: {
    container: 'tp-switch',
    slider: 'tp-switch-slider'
  },

  // Layout utilities
  layout: {
    container: 'tp-container',
    flex: 'tp-flex',
    flexCol: 'tp-flex-col',
    itemsCenter: 'tp-items-center',
    justifyBetween: 'tp-justify-between',
    wFull: 'tp-w-full',
    hidden: 'tp-hidden',
    row: 'tp-row',
    rowInline: 'tp-row-inline',
    dividerDashed: 'tp-divider-dashed',
    selectAuto: 'tp-select-auto'
  },
  
  // Spacing utilities
  spacing: {
    mb1: 'tp-mb-1',
    mb2: 'tp-mb-2',
    mb3: 'tp-mb-3',
    mb4: 'tp-mb-4',
    p1: 'tp-p-1',
    p2: 'tp-p-2',
    p3: 'tp-p-3',
    p4: 'tp-p-4',
  }
} as const;
