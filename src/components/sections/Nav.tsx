"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { scrollToHash } from "@/lib/scroll";
import { Container, CtaLink } from "@/components/ui";

function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language / Kieli"
      className="flex items-center rounded-full border border-border p-0.5 text-xs font-medium"
    >
      {(["fi", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === code
              ? "bg-accent text-accent-fg"
              : "text-muted hover:text-fg"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash("#top");
            }}
            className="text-lg font-semibold tracking-tight text-fg"
          >
            {site.brand.logoText}
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {site.nav.links.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleNav(link.href)}
                  className="text-sm text-muted transition-colors hover:text-fg"
                >
                  {t(link.label)}
                </button>
              </li>
            ))}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <div className="hidden md:block">
              <CtaLink href={site.nav.cta.href} variant="primary">
                {t(site.nav.cta.label)}
              </CtaLink>
            </div>
            <button
              type="button"
              className="md:hidden text-fg"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-bg/95 backdrop-blur-md md:hidden">
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {site.nav.links.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="w-full rounded-lg px-3 py-3 text-left text-base text-fg hover:bg-surface"
                  >
                    {t(link.label)}
                  </button>
                </li>
              ))}
              <li className="mt-2">
                {/* Nav CTA stays reachable on mobile too. */}
                <CtaLink
                  href={site.nav.cta.href}
                  variant="primary"
                  className="w-full"
                >
                  {t(site.nav.cta.label)}
                </CtaLink>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
