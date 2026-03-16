import type { Currency } from '../types';

export const formatCurrency = (amount: number, currency: Currency) => {
  if (currency === 'BTC') {
    return `₿${amount.toFixed(8)}`;
  }

  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: currency === 'CLP' ? 0 : 2,
  };

  const locale = currency === 'CLP' ? 'es-CL' : 'en-US';
  return new Intl.NumberFormat(locale, options).format(amount);
};