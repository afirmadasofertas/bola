"use client";

import { useWorldwide } from "@/hooks/useWorldwide";

export function SiteFooter() {
  const { copy } = useWorldwide();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {copy.footer.columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="legal-footer">
        <a href="#">{copy.footer.privacy}</a>
        <a href="#">{copy.footer.terms}</a>
        <span>{copy.footer.copyright}</span>
      </div>
    </footer>
  );
}
