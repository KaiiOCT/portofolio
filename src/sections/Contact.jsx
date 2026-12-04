import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import { PROFILE } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface border border-line rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <SectionHeading
              id="contact-heading"
              eyebrow="06 / Kontak"
              title="Mari membangun perangkat lunak yang andal bersama."
              description="Lulusan D3 Rekayasa Perangkat Lunak Aplikasi Telkom University 2026 yang terbuka untuk peluang kerja di bidang pengembangan web dan backend."
            />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href={`mailto:${PROFILE.email}`} variant="primary">
                <Mail className="w-4 h-4" />
                <span>Kirim Email</span>
              </Button>

              <Button
                variant="secondary"
                onClick={handleCopyEmail}
                className="font-mono text-xs"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? "Email Disalin" : "Salin Email"}</span>
              </Button>

              {PROFILE.github && (
                <Button
                  as="a"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="ghost"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              )}

              {PROFILE.linkedin && (
                <Button
                  as="a"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="ghost"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 grid grid-cols-1 gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-4 rounded-xl bg-subtle border border-line hover:border-line-strong transition-colors flex items-center gap-3.5"
            >
              <span className="w-9 h-9 rounded-lg bg-surface border border-line grid place-items-center text-accent shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Email
                </span>
                <span className="block text-sm font-semibold text-ink truncate">
                  {PROFILE.email}
                </span>
              </div>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="p-4 rounded-xl bg-subtle border border-line hover:border-line-strong transition-colors flex items-center gap-3.5"
            >
              <span className="w-9 h-9 rounded-lg bg-surface border border-line grid place-items-center text-accent shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Telepon
                </span>
                <span className="block font-mono text-sm font-semibold text-ink tabular-nums">
                  {PROFILE.phone}
                </span>
              </div>
            </a>

            <div className="p-4 rounded-xl bg-subtle border border-line flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-lg bg-surface border border-line grid place-items-center text-accent shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Alamat
                </span>
                <span className="block text-sm font-semibold text-ink">
                  {PROFILE.address}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
