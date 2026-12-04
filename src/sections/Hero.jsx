import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Terminal } from "lucide-react";
import Button from "../components/Button";
import { PROFILE } from "../data/profile";

export default function Hero() {
  const [tab, setTab] = useState("json");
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
      id="home"
      className="relative border-b border-line overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="bg-engineering-grid absolute inset-0 pointer-events-none" />

      <div className="relative max-w-editorial mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-accent-border text-accent text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-ink tracking-tight leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm sm:text-base text-accent font-medium">
              {PROFILE.title}
            </p>

            <p className="mt-5 text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button as="a" href="#projects" variant="primary">
                <span>Lihat Proyek</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
              <Button as="a" href="#contact" variant="secondary">
                <Mail className="w-4 h-4" />
                <span>Hubungi Saya</span>
              </Button>
              <Button
                variant="ghost"
                onClick={handleCopyEmail}
                className="font-mono text-xs"
                aria-live="polite"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? "Email Disalin!" : PROFILE.email}</span>
              </Button>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
            aria-label="Kartu spesifikasi teknis"
          >
            <div
              className="rounded-xl border border-line-strong overflow-hidden shadow-xl"
              style={{ backgroundColor: "var(--code-surface)" }}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-[#8ab4ff]" />
                  <span>faris-api-spec</span>
                </div>

                <div className="flex items-center gap-1" role="tablist" aria-label="Tampilan spesifikasi">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "json"}
                    onClick={() => setTab("json")}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                      tab === "json"
                        ? "bg-[#8ab4ff]/20 text-[#a9c8ff] border border-[#8ab4ff]/35"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    profile.json
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "http"}
                    onClick={() => setTab("http")}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                      tab === "http"
                        ? "bg-[#8ab4ff]/20 text-[#a9c8ff] border border-[#8ab4ff]/35"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    stack.http
                  </button>
                </div>
              </div>

              {tab === "json" ? (
                <pre className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto">
                  <code>
                    <span className="text-slate-500">{"// GET /api/v1/developer/faris\n"}</span>
                    {"{\n"}
                    {"  "}<span className="text-[#8ab4ff]">"nama"</span>: <span className="text-[#a9c8ff]">"Faris Rizky Ramadhan"</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"peran"</span>: <span className="text-[#a9c8ff]">"Backend Developer"</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"pendidikan"</span>: <span className="text-[#a9c8ff]">"D3 RPLA Telkom Univ (2026)"</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"ipk"</span>: <span className="text-amber-300">3.95</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"magang"</span>: <span className="text-[#a9c8ff]">"CoE Smart Tourism"</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"hak_cipta_hki"</span>: <span className="text-amber-300">3</span>{",\n"}
                    {"  "}<span className="text-[#8ab4ff]">"lokasi"</span>: <span className="text-[#a9c8ff]">"Tg. Priok, Jakarta Utara"</span>{"\n"}
                    {"}"}
                  </code>
                </pre>
              ) : (
                <pre className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto">
                  <code>
                    <span className="text-[#8ab4ff]">GET</span>{" /api/v1/keahlian HTTP/1.1\n"}
                    <span className="text-slate-500">Host: faris-portfolio.local</span>{"\n\n"}
                    <span className="text-[#a9c8ff]">Bahasa:</span>{"    PHP, Python, Java\n"}
                    <span className="text-[#a9c8ff]">Framework:</span>{" Laravel, Django\n"}
                    <span className="text-[#a9c8ff]">Database:</span>{"  MySQL, PostgreSQL, pgvector\n"}
                    <span className="text-[#a9c8ff]">Integrasi:</span>{" Midtrans, Gemini API (RAG)\n"}
                    <span className="text-[#a9c8ff]">Tools:</span>{"     Git, GitHub, VS Code, IntelliJ IDEA"}
                  </code>
                </pre>
              )}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
