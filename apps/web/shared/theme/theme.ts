import {
  BREAKPOINTS,
  FONT_WEIGHTS,
  PALETTE_DARK,
  PALETTE_LIGHT,
  RADII,
  SHADOWS,
  SPACING,
  TRANSITIONS,
} from './tokens';
import type { TColorKey } from './tokens';

const createTheme = (colors: Record<TColorKey, string>) => ({
  colors,
  fontWeights: FONT_WEIGHTS,
  spacing: SPACING,
  radii: RADII,
  shadows: SHADOWS,
  breakpoints: BREAKPOINTS,
  transitions: TRANSITIONS,
});

export const lightTheme = createTheme(PALETTE_LIGHT);
export const darkTheme = createTheme(PALETTE_DARK);

export type TTheme = typeof lightTheme;
