"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useState } from "react";
import { useWorldwide } from "@/hooks/useWorldwide";
import { productVariants } from "@/lib/product-data";

export function WorldCupHero() {
  const { copy, productOldPrice, productPrice, getCheckoutUrl } = useWorldwide();
  const [selectedId, setSelectedId] = useState<"mini" | "pro">("pro");
  const selectedVariant =
    productVariants.find((variant) => variant.id === selectedId) ??
    productVariants[1];
  const carouselImages = selectedVariant.images;
  const selectedSizeName =
    selectedVariant.id === "mini" ? copy.hero.mini : copy.hero.pro;

  return (
    <section className="world-cup-hero" aria-label="FIFA World Cup 26 hero">
      <div className="hero-copy-panel">
        <div className="hero-meta-row">
          <span>{copy.soccer}</span>
          <div className="hero-rating">
            <span
              className="hero-stars"
              aria-label="Rating 4.8 out of 5"
              style={{ "--rating": "90%" } as CSSProperties}
            >
              <span aria-hidden="true">★★★★★</span>
            </span>
            <span>4.8 (113)</span>
          </div>
        </div>

        <h1 className="hero-title">
          <span>{copy.hero.line1}</span>
          <span>{copy.hero.line2}</span>
          <span>
            {selectedSizeName} {copy.hero.ballSet}
          </span>
        </h1>

        <p className="hero-price">
          <span className="hero-compare">{productOldPrice(selectedVariant.id)}</span>
          <span>{productPrice(selectedVariant.id)}</span>
        </p>

        <div className="hero-carousel" aria-label="Product preview carousel">
          {carouselImages.map((image, index) => (
            <button
              className="hero-carousel-item"
              key={image.src}
              aria-label={`View product image ${index + 1}`}
              type="button"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 42vw, 150px"
              />
            </button>
          ))}
        </div>

        <div className="hero-size-block">
          <span className="hero-size-label">{copy.sizes}</span>
          <div className="hero-size-options">
            {productVariants.map((variant) => (
              <button
                aria-pressed={selectedVariant.id === variant.id}
                className="hero-size-choice"
                key={variant.id}
                onClick={() => setSelectedId(variant.id)}
                type="button"
              >
                <span>{variant.label}</span>
                {variant.id === "pro" ? (
                  <small aria-hidden="true">{copy.bestSeller}</small>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <a
          className="hero-buy-button"
          href={getCheckoutUrl(selectedVariant.id)}
          rel="noreferrer"
          referrerPolicy="no-referrer"
        >
          {copy.buyNow}
        </a>
      </div>
    </section>
  );
}
