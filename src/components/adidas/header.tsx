"use client";

import { useWorldwide } from "@/hooks/useWorldwide";
import { AdidasLogo } from "./adidas-logo";
import { FifaLogo } from "./fifa-logo";

export function Header() {
  const { copy } = useWorldwide();

  return (
    <header className="site-header">
      <div className="promo-bar">
        <button className="promo-link">
          <span className="promo-logos" aria-hidden="true">
            <AdidasLogo />
            <span className="brand-divider" />
            <FifaLogo />
          </span>
          <span>{copy.promoShipping}</span>
        </button>
      </div>
    </header>
  );
}
