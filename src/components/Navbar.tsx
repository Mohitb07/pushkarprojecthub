"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/data/portfolio";

interface NavbarProps {
  brandPrimary: string;
  brandAccent: string;
  items: NavItem[];
}

/**
 * Responsive single-page navbar matching the Pushkar Project Hub blue & orange identity,
 * with a mobile drawer featuring the glowing blue wave accent.
 */
export function Navbar({
  brandPrimary,
  brandAccent,
  items,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    function handleMediaChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopMedia.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopMedia.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-[#030d2b]/92 backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>

      <div className="border-b border-blue-400/35 shadow-[0_1px_18px_rgba(37,99,235,0.28)]">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center px-5 sm:px-6 lg:flex lg:justify-between">
          {/* Mobile menu toggle on left */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          {/* Brand wordmark (centered on mobile, left-aligned on desktop) */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="justify-self-center text-base font-extrabold tracking-wide uppercase sm:text-lg lg:justify-self-start lg:text-xl"
          >
            <span className="text-white">{brandPrimary} </span>
            <span className="text-accent">{brandAccent}</span>
          </a>

          {/* Balance spacer on mobile so brand stays centered */}
          <span className="h-10 w-10 lg:hidden" aria-hidden="true" />

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <ul className="flex items-center gap-6 text-sm font-semibold">
              {items.map((item) => {
                const isHighlight = item.variant === "highlight";
                const isExternal = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={
                        isHighlight
                          ? "tracking-wide text-danger-highlight transition-colors hover:text-[#ff4d5a]"
                          : "text-white/90 transition-colors hover:text-accent"
                      }
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile expanded drawer */}
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`absolute inset-x-0 top-full z-40 max-h-[calc(100svh-4rem)] overflow-x-hidden overflow-y-auto border-b border-blue-400/45 bg-gradient-to-b from-[#06184b]/98 via-[#041138]/98 to-[#041442]/98 px-7 pb-8 pt-6 shadow-[0_18px_40px_rgba(2,8,28,0.88)] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none lg:hidden ${
          menuOpen
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        {/* Decorative glowing blue ribbon curve on the right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 340"
          fill="none"
          className={`pointer-events-none absolute -right-8 top-0 h-full w-64 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            menuOpen
              ? "translate-x-0 opacity-85"
              : "translate-x-6 opacity-0"
          }`}
        >
          <defs>
            <linearGradient
              id="nav-wave-grad"
              x1="300"
              y1="20"
              x2="60"
              y2="320"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#2563eb" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#071a52" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M320 20C250 48 215 102 162 145C108 188 70 232 45 335"
            stroke="url(#nav-wave-grad)"
            strokeWidth="42"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M320 42C242 74 205 126 146 172C98 210 68 256 42 335"
            stroke="url(#nav-wave-grad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <ul className="relative z-10 flex flex-col gap-3.5 text-xl font-semibold tracking-tight">
          {items.map((item, index) => {
            const isHighlight = item.variant === "highlight";
            const isExternal = item.href.startsWith("http");
            return (
              <li
                key={item.label}
                style={{
                  transitionDelay: menuOpen ? `${60 + index * 55}ms` : "0ms",
                }}
                className={`transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  menuOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-4 opacity-0"
                }`}
              >
                <a
                  href={item.href}
                  tabIndex={menuOpen ? undefined : -1}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={
                    isHighlight
                      ? "inline-block py-0.5 font-bold text-danger-highlight transition-colors hover:text-[#ff4d5a]"
                      : "inline-block py-0.5 text-white transition-colors hover:text-accent"
                  }
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
