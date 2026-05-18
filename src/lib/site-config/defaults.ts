import type { SiteConfig } from "./types";

export const defaultSiteConfig: SiteConfig = {
  basePriceUsd: 89,
  oldPriceUsd: 500,
  checkoutLinks: [
    {
      id: "link-1",
      label: "Checkout 1",
      url: "https://checkout.example.com/world-cup-pro",
    },
  ],
  activeCheckoutLinkId: "link-1",
  checkoutGroups: [
    {
      id: "group-1",
      label: "Default group",
      productLinks: {
        mini: "https://checkout.example.com/world-cup-mini",
        pro: "https://checkout.example.com/world-cup-pro",
      },
    },
  ],
  activeCheckoutGroupId: "group-1",
  products: [
    {
      id: "mini",
      name: "FIFA World Cup 26 Historical Mini Ball Set",
      priceUsd: 59,
      oldPriceUsd: 250,
    },
    {
      id: "pro",
      name: "FIFA World Cup 26 Historical Pro Ball Set",
      priceUsd: 89,
      oldPriceUsd: 500,
    },
  ],
  globalScripts: [],
};
