import { promises as fs } from "fs";
import path from "path";
import { defaultSiteConfig } from "./defaults";
import type { SiteConfig } from "./types";

const configPath = path.join(process.cwd(), "data", "site-config.json");

export async function readSiteConfig(): Promise<SiteConfig> {
  try {
    const raw = await fs.readFile(configPath, "utf8");
    return {
      ...defaultSiteConfig,
      ...(JSON.parse(raw) as Partial<SiteConfig>),
    };
  } catch {
    return defaultSiteConfig;
  }
}

export async function writeSiteConfig(config: SiteConfig) {
  await fs.mkdir(path.dirname(configPath), { recursive: true });
  await fs.writeFile(configPath, JSON.stringify(config, null, 2), "utf8");
}

export function validateSiteConfig(config: SiteConfig) {
  if (!Number.isFinite(config.basePriceUsd) || config.basePriceUsd <= 0) {
    return "Base price must be a positive number.";
  }
  if (!Number.isFinite(config.oldPriceUsd) || config.oldPriceUsd <= 0) {
    return "Old price must be a positive number.";
  }
  if (!Array.isArray(config.checkoutLinks) || config.checkoutLinks.length < 1) {
    return "At least one checkout link is required.";
  }
  if (!config.checkoutLinks.some((link) => link.id === config.activeCheckoutLinkId)) {
    return "Active checkout link must exist.";
  }
  if (!Array.isArray(config.globalScripts)) {
    return "Global scripts must be an array.";
  }
  return null;
}
