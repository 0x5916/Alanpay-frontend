import { useCallback } from 'react';

interface FormatCurrencyOptions {
  currency?: string;
  locale?: string;
}

export const useCurrencyFormatter = (options: FormatCurrencyOptions = {}) => {
  const { currency = 'USD', locale = 'en-US' } = options;

  const formatCurrency = useCallback(
    (value: number) => {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
      }).format(value);
    },
    [currency, locale]
  );

  const formatCurrencyRaw = useCallback(
    (value: number) => {
      return new Intl.NumberFormat(locale, {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
    [locale]
  );

  return { formatCurrency, formatCurrencyRaw };
};
