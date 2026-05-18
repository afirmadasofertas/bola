import { fallbackCurrencyForCountry } from "./countryLocaleMap";
import { worldwideConfig } from "./config";

type Cached<T> = {
  expiresAt: number;
  value: T;
};

function cacheKey(key: string) {
  return `${worldwideConfig.cacheVersion}_${key}`;
}

export function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(cacheKey(key));
    if (!raw) {
      return null;
    }
    const cached = JSON.parse(raw) as Cached<T>;
    if (cached.expiresAt < Date.now()) {
      localStorage.removeItem(cacheKey(key));
      return null;
    }
    return cached.value;
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, value: T) {
  localStorage.setItem(
    cacheKey(key),
    JSON.stringify({
      expiresAt: Date.now() + worldwideConfig.cacheTtlMs,
      value,
    } satisfies Cached<T>)
  );
}

export async function fetchCountryByIp() {
  const cached = readCache<string>("country");
  if (cached) {
    return cached;
  }

  const endpoints = [
    "https://ipapi.co/json/",
    "https://ipwho.is/",
    "https://api.country.is/",
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        continue;
      }
      const data = await response.json();
      const country = String(data.country_code ?? data.country ?? "").toUpperCase();
      if (/^[A-Z]{2}$/.test(country)) {
        writeCache("country", country);
        return country;
      }
    } catch {
      // Try the next provider.
    }
  }

  return worldwideConfig.defaultCountry;
}

export async function fetchCurrencyForCountry(country: string) {
  const normalizedCountry = country.toUpperCase();
  const cached = readCache<string>(`currency_${normalizedCountry}`);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/alpha/${normalizedCountry}?fields=currencies`
    );
    if (response.ok) {
      const data = await response.json();
      const currency = Object.keys(data.currencies ?? {})[0];
      if (currency) {
        writeCache(`currency_${normalizedCountry}`, currency);
        return currency;
      }
    }
  } catch {
    // Fall through to fallback map.
  }

  const fallback = fallbackCurrencyForCountry(normalizedCountry);
  writeCache(`currency_${normalizedCountry}`, fallback);
  return fallback;
}

export async function fetchUsdRates() {
  const cached = readCache<Record<string, number>>("rates_USD");
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (response.ok) {
      const data = await response.json();
      const rates = data.rates as Record<string, number>;
      if (rates?.USD) {
        writeCache("rates_USD", rates);
        return rates;
      }
    }
  } catch {
    // Use USD-only fallback below.
  }

  return { USD: 1 };
}
