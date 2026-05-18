"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { FifaLogo } from "@/components/adidas/fifa-logo";
import type { SiteConfig } from "@/lib/site-config/types";
import { defaultSiteConfig } from "@/lib/site-config/defaults";
import {
  fetchCountryByIp,
  fetchCurrencyForCountry,
  fetchUsdRates,
} from "@/lib/worldwide/currency";
import { formatPrice } from "@/lib/worldwide/formatPrice";
import {
  isSupportedLocale,
  type SupportedLocale,
  worldwideConfig,
} from "@/lib/worldwide/config";
import { localeForCountry } from "@/lib/worldwide/countryLocaleMap";
import { getCopy, type LandingCopy } from "@/lib/worldwide/copy";

type WorldwideContextValue = {
  locale: SupportedLocale;
  country: string;
  currency: string;
  ready: boolean;
  price: string;
  oldPrice: string;
  savings: string;
  checkoutUrl: string;
  checkoutLinks: SiteConfig["checkoutLinks"];
  activeCheckoutLink: SiteConfig["checkoutLinks"][number] | null;
  activeCheckoutGroup: SiteConfig["checkoutGroups"][number] | null;
  copy: LandingCopy;
  config: SiteConfig;
  t: (key: keyof LandingCopy) => string;
  formatUsd: (amountUsd: number) => string;
  productPrice: (productId: string) => string;
  productOldPrice: (productId: string) => string;
  getCheckoutUrl: (productId?: string) => string;
};

const WorldwideContext = createContext<WorldwideContextValue | null>(null);

function readQueryOverrides() {
  const params = new URLSearchParams(window.location.search);
  return {
    country: params.get("country")?.toUpperCase() ?? null,
    lang: params.get("lang") ?? null,
    currency: params.get("currency")?.toUpperCase() ?? null,
  };
}

function appendUtms(url: string) {
  if (url.startsWith("#")) {
    return url;
  }

  try {
    const source = new URLSearchParams(window.location.search);
    const target = new URL(url);

    source.forEach((value, key) => {
      if (key.startsWith("utm_") || key === "fbclid" || key === "gclid") {
        target.searchParams.set(key, value);
      }
    });

    return target.toString();
  } catch {
    return url;
  }
}

export function WorldwideProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [country, setCountry] = useState(worldwideConfig.defaultCountry);
  const [locale, setLocale] = useState<SupportedLocale>(worldwideConfig.defaultLocale);
  const [currency, setCurrency] = useState(worldwideConfig.defaultCurrency);
  const [rates, setRates] = useState<Record<string, number>>({ USD: 1 });
  const [config, setConfig] = useState<SiteConfig>(defaultSiteConfig);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      const minimumLoading = new Promise((resolve) => {
        window.setTimeout(resolve, 3000);
      });
      const overrides = readQueryOverrides();
      const detectedCountry = overrides.country ?? (await fetchCountryByIp());
      const resolvedLocale =
        overrides.lang && isSupportedLocale(overrides.lang)
          ? overrides.lang
          : localeForCountry(detectedCountry);
      const resolvedCurrency =
        overrides.currency ?? (await fetchCurrencyForCountry(detectedCountry));

      const [resolvedRates, configResponse] = await Promise.all([
        fetchUsdRates(),
        fetch("/api/config", { cache: "no-store" }),
      ]);

      const resolvedConfig = configResponse.ok
        ? ((await configResponse.json()) as SiteConfig)
        : defaultSiteConfig;

      await minimumLoading;

      if (cancelled) {
        return;
      }

      setCountry(detectedCountry);
      setLocale(resolvedLocale);
      setCurrency(resolvedCurrency);
      setRates(resolvedRates);
      setConfig(resolvedConfig);
      document.documentElement.lang = resolvedLocale;
      document.documentElement.dir = worldwideConfig.rtlLocales.has(resolvedLocale)
        ? "rtl"
        : "ltr";
      setReady(true);
    }

    boot().catch(() => {
      window.setTimeout(() => {
        if (!cancelled) {
          setReady(true);
        }
      }, 3000);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const rate = rates[currency] ?? 1;
  const copy = getCopy(locale);

  const formatUsd = useCallback(
    (amountUsd: number) => formatPrice(amountUsd * rate, currency, locale),
    [currency, locale, rate]
  );

  const activeCheckoutLink =
    config.checkoutLinks.find((link) => link.id === config.activeCheckoutLinkId) ??
    config.checkoutLinks[0] ??
    null;

  const activeCheckoutGroup =
    config.checkoutGroups.find((group) => group.id === config.activeCheckoutGroupId) ??
    config.checkoutGroups[0] ??
    null;

  const getCheckoutUrl = useCallback(
    (productId?: string) => {
      const groupUrl =
        productId && activeCheckoutGroup?.productLinks
          ? activeCheckoutGroup.productLinks[productId]
          : null;
      return appendUtms(groupUrl ?? activeCheckoutLink?.url ?? "#offer");
    },
    [activeCheckoutGroup, activeCheckoutLink]
  );

  const value = useMemo<WorldwideContextValue>(() => {
    const productFor = (productId: string) =>
      config.products.find((product) => product.id === productId);

    return {
      locale,
      country,
      currency,
      ready,
      price: formatUsd(config.basePriceUsd),
      oldPrice: formatUsd(config.oldPriceUsd),
      savings: formatUsd(Math.max(0, config.oldPriceUsd - config.basePriceUsd)),
      checkoutUrl: getCheckoutUrl(),
      checkoutLinks: config.checkoutLinks,
      activeCheckoutLink,
      activeCheckoutGroup,
      copy,
      config,
      t: (key) => String(copy[key] ?? key),
      formatUsd,
      productPrice: (productId) =>
        formatUsd(productFor(productId)?.priceUsd ?? config.basePriceUsd),
      productOldPrice: (productId) =>
        formatUsd(productFor(productId)?.oldPriceUsd ?? config.oldPriceUsd),
      getCheckoutUrl,
    };
  }, [
    locale,
    country,
    currency,
    ready,
    formatUsd,
    config,
    getCheckoutUrl,
    activeCheckoutLink,
    activeCheckoutGroup,
    copy,
  ]);

  if (!ready) {
    return (
      <div className="worldwide-loading" role="status" aria-live="polite">
        <div className="worldwide-loader-card">
          <div className="worldwide-loader-mark" aria-hidden="true">
            <FifaLogo />
          </div>
          <span>{copy.loading}</span>
          <div className="worldwide-loader-bar" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    );
  }

  return (
    <WorldwideContext.Provider value={value}>{children}</WorldwideContext.Provider>
  );
}

export function useWorldwide() {
  const context = useContext(WorldwideContext);
  if (!context) {
    throw new Error("useWorldwide must be used inside WorldwideProvider");
  }
  return context;
}
