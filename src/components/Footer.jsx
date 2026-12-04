import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded bg-accent-soft border border-accent-border grid place-items-center font-mono text-[11px] font-semibold text-accent">
            {PROFILE.initials}
          </span>
          <div className="text-sm text-ink-muted">
            <span className="text-ink font-medium">{PROFILE.name}</span>
            <span className="mx-2">&middot;</span>
            <span>&copy; 2026</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-ink-muted">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            aria-label="Kirim email"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">Email</span>
          </a>

          {PROFILE.github && (
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}

          {PROFILE.linkedin && (
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          )}

          <a
            href="#home"
            className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-accent transition-colors ml-2"
          >
            <span>Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
