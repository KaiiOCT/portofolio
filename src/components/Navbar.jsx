import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";

const SECTION_IDS = PROFILE.navLinks.map((item) => item.id);

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line"
      style={{
        backgroundColor: "var(--nav-backdrop)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 group focus-visible:rounded-md"
          aria-label={`${PROFILE.name} — Beranda`}
        >
          <span className="w-8 h-8 rounded-md bg-accent-soft border border-accent-border grid place-items-center font-mono text-xs font-semibold text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
            {PROFILE.initials}
          </span>
          <span className="font-display font-semibold text-sm text-ink tracking-tight hidden sm:inline">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          {PROFILE.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-accent rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-lg border border-line bg-surface hover:bg-surface-hover text-ink-secondary hover:text-ink grid place-items-center transition-colors"
            aria-label={theme === "dark" ? "Ubah ke tema terang" : "Ubah ke tema gelap"}
            title={theme === "dark" ? "Mode terang" : "Mode gelap"}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-lg border border-line bg-surface hover:bg-surface-hover text-ink grid place-items-center transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-line bg-canvas px-4 py-3 flex flex-col gap-1"
        >
          {PROFILE.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
