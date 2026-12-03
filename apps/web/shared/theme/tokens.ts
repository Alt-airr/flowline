export const PALETTE_LIGHT = {
  BACKGROUND: '#F7F8FA',
  SURFACE: '#FFFFFF',
  SURFACE_MUTED: '#F1F2F6',
  BORDER: '#E3E5EA',
  BORDER_STRONG: '#CBD0D9',

  TEXT_PRIMARY: '#16181D',
  TEXT_SECONDARY: '#5B6271',
  TEXT_DISABLED: '#9AA1AF',
  TEXT_INVERSE: '#FFFFFF',

  PRIMARY: '#4F46E5',
  PRIMARY_HOVER: '#4338CA',
  PRIMARY_SOFT: '#EEF0FE',

  SUCCESS: '#16A34A',
  WARNING: '#D97706',
  DANGER: '#DC2626',
  DANGER_SOFT: '#FEF0F0',

  OVERLAY: 'rgba(16, 18, 24, 0.48)',
} as const;

export const PALETTE_DARK: Record<keyof typeof PALETTE_LIGHT, string> = {
  BACKGROUND: '#0E1014',
  SURFACE: '#171A20',
  SURFACE_MUTED: '#1E222A',
  BORDER: '#2A2F39',
  BORDER_STRONG: '#3B424F',

  TEXT_PRIMARY: '#F2F4F8',
  TEXT_SECONDARY: '#A4ABBA',
  TEXT_DISABLED: '#6B7383',
  TEXT_INVERSE: '#0E1014',

  PRIMARY: '#8B85F5',
  PRIMARY_HOVER: '#A39EF8',
  PRIMARY_SOFT: '#232340',

  SUCCESS: '#4ADE80',
  WARNING: '#FBBF24',
  DANGER: '#F87171',
  DANGER_SOFT: '#2A1B1D',

  OVERLAY: 'rgba(0, 0, 0, 0.64)',
};

export const FONT_WEIGHTS = {
  REGULAR: 400,
  MEDIUM: 500,
  SEMIBOLD: 600,
  BOLD: 700,
} as const;

export const SPACING = {
  XS: '0.4rem',
  SM: '0.8rem',
  MD: '1.2rem',
  LG: '1.6rem',
  XL: '2.4rem',
  XXL: '3.2rem',
} as const;

export const RADII = {
  SM: '0.4rem',
  MD: '0.8rem',
  LG: '1.2rem',
  PILL: '999rem',
} as const;

export const SHADOWS = {
  SM: '0 1px 2px rgba(16, 18, 24, 0.06)',
  MD: '0 4px 12px rgba(16, 18, 24, 0.08)',
  LG: '0 12px 32px rgba(16, 18, 24, 0.14)',
} as const;

export const BREAKPOINTS = {
  MOBILE: '30rem',
  TABLET: '48rem',
  DESKTOP: '64rem',
  WIDE: '90rem',
} as const;

export const TRANSITIONS = {
  FAST: '120ms ease',
  BASE: '200ms ease',
} as const;

export type TColorKey = keyof typeof PALETTE_LIGHT;
export type TFontWeight = keyof typeof FONT_WEIGHTS;
export type TSpacingKey = keyof typeof SPACING;
