"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { SiteConfig } from "@/lib/site-config/types";
import { defaultSiteConfig } from "@/lib/site-config/defaults";

const adminPassword = process.env.NEXT_PUBLIC_CONFIG_PASSWORD ?? "aglomerado";

function parseJsonField<T>(value: string, fallback: T) {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function ConfigClient() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [config, setConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [checkoutLinksJson, setCheckoutLinksJson] = useState("[]");
  const [checkoutGroupsJson, setCheckoutGroupsJson] = useState("[]");
  const [productsJson, setProductsJson] = useState("[]");
  const [scriptsText, setScriptsText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/config", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: SiteConfig) => {
        setConfig(data);
        setCheckoutLinksJson(JSON.stringify(data.checkoutLinks, null, 2));
        setCheckoutGroupsJson(JSON.stringify(data.checkoutGroups, null, 2));
        setProductsJson(JSON.stringify(data.products, null, 2));
        setScriptsText(data.globalScripts.join("\n\n---SCRIPT---\n\n"));
      })
      .catch(() => setMessage("Could not load config."));
  }, []);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password === adminPassword) {
      setLoggedIn(true);
      setMessage("");
      return;
    }
    setMessage("Invalid password.");
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextConfig: SiteConfig = {
      ...config,
      basePriceUsd: Number(config.basePriceUsd),
      oldPriceUsd: Number(config.oldPriceUsd),
      checkoutLinks: parseJsonField(checkoutLinksJson, config.checkoutLinks),
      checkoutGroups: parseJsonField(checkoutGroupsJson, config.checkoutGroups),
      products: parseJsonField(productsJson, config.products),
      globalScripts: scriptsText
        .split("---SCRIPT---")
        .map((script) => script.trim())
        .filter(Boolean),
    };

    const response = await fetch("/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextConfig),
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error ?? "Could not save config.");
      return;
    }

    setConfig(data.config);
    setMessage("Config saved.");
  };

  if (!loggedIn) {
    return (
      <main className="config-page">
        <form className="config-card" onSubmit={handleLogin}>
          <h1>Config Login</h1>
          <label>
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
            />
          </label>
          <button type="submit">Enter</button>
          {message ? <p>{message}</p> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="config-page">
      <form className="config-card config-card-wide" onSubmit={handleSave}>
        <h1>Worldwide Config</h1>

        <div className="config-grid">
          <label>
            Base price USD
            <input
              value={config.basePriceUsd}
              onChange={(event) =>
                setConfig({ ...config, basePriceUsd: Number(event.target.value) })
              }
              min="1"
              step="0.01"
              type="number"
            />
          </label>

          <label>
            Old price USD
            <input
              value={config.oldPriceUsd}
              onChange={(event) =>
                setConfig({ ...config, oldPriceUsd: Number(event.target.value) })
              }
              min="1"
              step="0.01"
              type="number"
            />
          </label>

          <label>
            Active checkout link id
            <input
              value={config.activeCheckoutLinkId}
              onChange={(event) =>
                setConfig({ ...config, activeCheckoutLinkId: event.target.value })
              }
            />
          </label>

          <label>
            Active checkout group id
            <input
              value={config.activeCheckoutGroupId}
              onChange={(event) =>
                setConfig({ ...config, activeCheckoutGroupId: event.target.value })
              }
            />
          </label>
        </div>

        <label>
          Checkout links JSON
          <textarea
            value={checkoutLinksJson}
            onChange={(event) => setCheckoutLinksJson(event.target.value)}
            rows={8}
          />
        </label>

        <label>
          Checkout groups JSON
          <textarea
            value={checkoutGroupsJson}
            onChange={(event) => setCheckoutGroupsJson(event.target.value)}
            rows={10}
          />
        </label>

        <label>
          Products JSON
          <textarea
            value={productsJson}
            onChange={(event) => setProductsJson(event.target.value)}
            rows={8}
          />
        </label>

        <label>
          Global scripts
          <textarea
            value={scriptsText}
            onChange={(event) => setScriptsText(event.target.value)}
            placeholder="Paste HTML/JS. Separate scripts with ---SCRIPT---"
            rows={10}
          />
        </label>

        <button type="submit">Save config</button>
        {message ? <p>{message}</p> : null}
      </form>
    </main>
  );
}
