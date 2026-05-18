export type CheckoutLink = {
  id: string;
  label: string;
  url: string;
};

export type CheckoutGroup = {
  id: string;
  label: string;
  productLinks: Record<string, string>;
};

export type ConfigProduct = {
  id: "mini" | "pro" | string;
  name: string;
  priceUsd: number;
  oldPriceUsd: number;
};

export type SiteConfig = {
  basePriceUsd: number;
  oldPriceUsd: number;
  checkoutLinks: CheckoutLink[];
  activeCheckoutLinkId: string;
  checkoutGroups: CheckoutGroup[];
  activeCheckoutGroupId: string;
  products: ConfigProduct[];
  globalScripts: string[];
};
