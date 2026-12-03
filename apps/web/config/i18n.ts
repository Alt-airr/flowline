import boardEn from '../public/locales/en/board.json';
import commonEn from '../public/locales/en/common.json';
import projectsEn from '../public/locales/en/projects.json';
import boardRu from '../public/locales/ru/board.json';
import commonRu from '../public/locales/ru/common.json';
import projectsRu from '../public/locales/ru/projects.json';

import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/constants';

export type TLocale = (typeof SUPPORTED_LOCALES)[number];
export type TNamespace = 'common' | 'projects' | 'board';

type TDictionary = Record<string, string>;

const DICTIONARIES: Record<TLocale, Record<TNamespace, TDictionary>> = {
  en: { common: commonEn, projects: projectsEn, board: boardEn },
  ru: { common: commonRu, projects: projectsRu, board: boardRu },
};

export const isSupportedLocale = (value: string): value is TLocale =>
  SUPPORTED_LOCALES.includes(value as TLocale);

export const getDictionary = (locale: TLocale, namespace: TNamespace): TDictionary =>
  DICTIONARIES[locale]?.[namespace] ?? DICTIONARIES[DEFAULT_LOCALE][namespace];
