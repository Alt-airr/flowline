import { css } from 'styled-components';
import type { RuleSet } from 'styled-components';

import { FONT_WEIGHTS } from './tokens';
import type { TFontWeight } from './tokens';

const ROOT_FONT_SIZE = 10;

const toRem = (pixels: string): string => `${Number(pixels) / ROOT_FONT_SIZE}rem`;

export const pickThemeFontStyles = (
  fontSize: string,
  lineHeight: string,
  fontWeight: TFontWeight = 'REGULAR',
): RuleSet<object> => css`
  font-size: ${toRem(fontSize)};
  line-height: ${toRem(lineHeight)};
  font-weight: ${FONT_WEIGHTS[fontWeight]};
`;
