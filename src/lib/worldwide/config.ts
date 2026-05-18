export const supportedLocales = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "nl",
  "pt-BR",
  "pt-PT",
  "pl",
  "sv",
  "tr",
  "ar",
  "he",
  "ru",
  "ja",
  "ko",
  "zh-Hans",
  "zh-Hant",
  "hi",
  "id",
] as const;

export type SupportedLocale = (typeof supportedLocales)[number];

export const worldwideConfig = {
  defaultLocale: "en" as SupportedLocale,
  defaultCountry: "US",
  defaultCurrency: "USD",
  baseCurrency: "USD",
  cacheTtlMs: 1000 * 60 * 60 * 12,
  cacheVersion: "worldwide_v1",
  noFractionCurrencies: new Set([
    "JPY",
    "KRW",
    "CLP",
    "VND",
    "XOF",
    "XAF",
    "PYG",
    "IDR",
  ]),
  rtlLocales: new Set<SupportedLocale>(["ar", "he"]),
};

export function isSupportedLocale(locale: string): locale is SupportedLocale {
  return supportedLocales.includes(locale as SupportedLocale);
}
