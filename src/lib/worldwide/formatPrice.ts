import { worldwideConfig } from "./config";

export function formatPrice(amount: number, currency: string, locale: string) {
  const zeroFraction = worldwideConfig.noFractionCurrencies.has(currency);

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: zeroFraction ? 0 : 2,
    minimumFractionDigits: zeroFraction ? 0 : 0,
  }).format(amount);
}
