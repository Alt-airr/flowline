import type { TTheme } from './theme';
import type { TColorKey } from './tokens';

interface IThemedProps {
  theme: TTheme;
}

export const pickThemeColor =
  (key: TColorKey) =>
  ({ theme }: IThemedProps): string =>
    theme.colors[key];
