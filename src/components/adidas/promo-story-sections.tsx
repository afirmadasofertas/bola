"use client";

import { useWorldwide } from "@/hooks/useWorldwide";

export function PromoStorySections() {
  const { copy, getCheckoutUrl } = useWorldwide();
  const promoSections = [copy.promo];

  return (
    <section className="promo-story-stack" aria-label="World Cup collector promotions">
      {promoSections.map((section) => (
        <article className="promo-story-section" key={section.title.join(" ")}>
          <div className="promo-story-copy">
            <h2>
              {section.title.map((line, lineIndex) => (
                <span
                  className={
                    lineIndex === section.accentIndex ? "is-gold" : undefined
                  }
                  key={line}
                >
                  {line}
                </span>
              ))}
            </h2>
            <p>{section.body}</p>
            <strong>
              {section.kicker.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </strong>
            <a
              className="promo-story-button"
              href={getCheckoutUrl("pro")}
              rel="noreferrer"
              referrerPolicy="no-referrer"
            >
              {copy.buyNow}
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
