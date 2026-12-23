export const colors = {
  'deep-navy': '#102A43',
  'on-deep-navy': '#FFFFFF',
  'clinical-teal': '#087E75',
  'on-clinical-teal': '#FFFFFF',
  'warm-amber': '#D69E36',
  'on-warm-amber': '#102A43',
  'alert-crimson': '#C24141',
  'on-alert-crimson': '#FFFFFF',
  'muted-slate': '#486581',
  'on-muted-slate': '#FFFFFF',
  'cool-off-white': '#F4F7FA',
  'border-subtle': '#D9E2EC',

  'light-primary': '#102A43',
  'light-on-primary': '#FFFFFF',
  'light-primary-container': '#E9F1FF',
  'light-on-primary-container': '#011D35',
  'light-secondary': '#087E75',
  'light-on-secondary': '#FFFFFF',
  'light-secondary-container': '#E6F6F4',
  'light-on-secondary-container': '#003733',
  'light-warning': '#D69E36',
  'light-on-warning': '#102A43',
  'light-warning-container': '#FFEED9',
  'light-on-warning-container': '#432C00',
  'light-error': '#C24141',
  'light-on-error': '#FFFFFF',
  'light-error-container': '#FFEDEB',
  'light-on-error-container': '#68000D',
  'light-neutral-container': '#EEF1F8',
  'light-on-neutral-container': '#2D3136',
  'light-surface': '#F4F7FA',
  'light-surface-card': '#FFFFFF',
  'light-surface-elevated': '#FFFFFF',
  'light-on-surface': '#102A43',
  'light-on-surface-variant': '#486581',
  'light-outline': '#8D9198',
  'light-outline-variant': '#D9E2EC',

  'dark-primary': '#B0C9E8',
  'dark-on-primary': '#011D35',
  'dark-primary-container': '#19324B',
  'dark-on-primary-container': '#E9F1FF',
  'dark-secondary': '#5CBAB0',
  'dark-on-secondary': '#00201D',
  'dark-secondary-container': '#003733',
  'dark-on-secondary-container': '#B2FFF5',
  'dark-warning': '#F8BC52',
  'dark-on-warning': '#281900',
  'dark-warning-container': '#5F4100',
  'dark-on-warning-container': '#FFEED9',
  'dark-error': '#FFB3AF',
  'dark-on-error': '#410005',
  'dark-error-container': '#8B181E',
  'dark-on-error-container': '#FFEDEB',
  'dark-neutral-container': '#2D3136',
  'dark-on-neutral-container': '#E0E2EA',
  'dark-surface': '#0B1929',
  'dark-surface-card': '#102A43',
  'dark-surface-elevated': '#19324B',
  'dark-on-surface': '#F4F7FA',
  'dark-on-surface-variant': '#95ADCC',
  'dark-outline': '#617996',
  'dark-outline-variant': '#314863'
} as const;

export const borderRadius = {
  'none': '0px',
  'xs': '4px',
  'input': '6px',
  'card': '8px',
  'lg': '12px',
  'pill': '9999px'
} as const;

export const spacing = {
  'xs': '4px',
  'sm': '8px',
  'md': '12px',
  'lg': '16px',
  'xl': '24px',
  '2xl': '32px',
  'section': '40px',
  'page-mobile': '16px',
  'page-desktop': '24px'
} as const;

export const fontFamily = {
  'display': '"Plus Jakarta Sans", sans-serif',
  'headline': '"Plus Jakarta Sans", sans-serif',
  'title': '"Plus Jakarta Sans", sans-serif',
  'body': '"Lato", sans-serif',
  'label': '"Plus Jakarta Sans", sans-serif',
  'metric': '"Plus Jakarta Sans", sans-serif',
  'mono': '"Source Code Pro", monospace'
} as const;

export const fontSize = {
  'display-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.75px', fontWeight: '700' }],
  'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '700' }],
  'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.4px', fontWeight: '700' }],
  'headline-md': ['22px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '600' }],
  'title-lg': ['18px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '600' }],
  'title-md': ['16px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '600' }],
  'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
  'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
  'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
  'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
  'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.25px', fontWeight: '600' }],
  'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.35px', fontWeight: '600' }],
  'metric-lg': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '700' }],
  'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }]
} as const;

export const transitionDuration = {
  'state-change': '100ms',
  'surface-enter': '200ms',
  'surface-exit': '150ms'
} as const;

export const transitionDelay = {
  'state-change': '0ms',
  'surface-enter': '0ms',
  'surface-exit': '0ms'
} as const;

export const transitionTimingFunction = {
  'state-change': 'ease-out',
  'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
  'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)'
} as const;

export const tailwindConfig = {
  darkMode: 'class',
  theme: {
    extend: {
      colors,
      borderRadius,
      spacing,
      fontFamily,
      fontSize,
      transitionDuration,
      transitionDelay,
      transitionTimingFunction
    }
  }
} as const;

export const tokens = {
  colors,
  borderRadius,
  spacing,
  fontFamily,
  fontSize,
  transitionDuration,
  transitionDelay,
  transitionTimingFunction
} as const;

export function cssVariables(): string {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(colors)) {
    lines.push(`--color-${key}: ${value};`);
  }
  for (const [key, value] of Object.entries(borderRadius)) {
    lines.push(`--radius-${key}: ${value};`);
  }
  for (const [key, value] of Object.entries(spacing)) {
    lines.push(`--space-${key}: ${value};`);
  }
  return `:root {\n  ${lines.join('\n  ')}\n}`;
}