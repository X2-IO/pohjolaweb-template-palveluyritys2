"use client";

import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { scrollToHash } from "@/lib/scroll";
import { Container } from "@/components/ui";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border py-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          {/* Brand */}
          <div>
            <div className="text-lg font-semibold tracking-tight text-fg">
              {site.brand.logoText}
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">
              {t(site.footer.tagline)}
            </p>
          </div>

          {/* Link columns */}
          {site.footer.columns.map((col, i) => (
            <div key={i}>
              <h3 className="text-sm font-medium text-fg">{t(col.title)}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      onClick={
                        link.href.startsWith("#")
                          ? (e) => {
                              e.preventDefault();
                              scrollToHash(link.href);
                            }
                          : undefined
                      }
                      className="text-sm text-muted transition-colors hover:text-fg"
                    >
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8 text-sm text-muted">
          {t(site.footer.legal)}
        </div>
      </Container>
    </footer>
  );
}
