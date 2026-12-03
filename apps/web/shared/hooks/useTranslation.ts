'use client';

import { useCallback } from 'react';

import { getDictionary } from '@/config/i18n';
import type { TLocale, TNamespace } from '@/config/i18n';
import { DEFAULT_LOCALE } from '@/constants';

type TTranslate = (key: string, values?: Record<string, string | number>) => string;

const interpolate = (template: string, values?: Record<string, string | number>): string => {
  if (!values) {
    return template;
  }

  return Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, String(value)),
    template,
  );
};

export const useTranslation = (namespace: TNamespace, locale: TLocale = DEFAULT_LOCALE) => {
  const t = useCallback<TTranslate>(
    (key, values) => {
      const dictionary = getDictionary(locale, namespace);
      const template = dictionary[key];

      if (template === undefined) {
        return `${namespace}.${key}`;
      }

      return interpolate(template, values);
    },
    [namespace, locale],
  );

  return { t };
};
