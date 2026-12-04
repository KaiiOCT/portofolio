import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, GraduationCap, ShieldCheck } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { COPYRIGHTS, EDUCATION } from "../data/experience";

export default function Education() {
  const [copiedNo, setCopiedNo] = useState("");

  const copyNumber = async (number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedNo(number);
      setTimeout(() => setCopiedNo(""), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section
      id="education"
      className="border-b border-line py-20 sm:py-24"
      aria-labelledby="education-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <SectionHeading
          id="education-heading"
          eyebrow="05 / Pendidikan & Pencapaian"
          title="Latar belakang akademik dan Hak Cipta terdaftar."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 space-y-4"
          >
            <article className="bg-surface border border-line rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="w-10 h-10 rounded-lg bg-accent-soft border border-accent-border grid place-items-center text-accent">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {EDUCATION.period}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {EDUCATION.institution}
                </h3>
                <p className="text-sm font-medium text-ink-secondary mt-1">
                  {EDUCATION.degree}
                </p>
                <p className="font-mono text-xs text-ink-muted mt-0.5">
                  {EDUCATION.degreeSubtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  IPK Kumulatif
                </span>
                <span className="font-mono text-base font-bold text-accent tabular-nums">
                  {EDUCATION.gpa}
                </span>
              </div>
            </article>

            <article className="bg-surface border border-line rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  {EDUCATION.previousEducation.institution}
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {EDUCATION.previousEducation.program}
                </p>
              </div>
              <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
                {EDUCATION.previousEducation.period}
              </span>
            </article>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0 bg-surface border border-line rounded-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-line bg-subtle flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span className="font-display text-sm font-semibold text-ink">
                  Hak Kekayaan Intelektual (HKI)
                </span>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                3 Karya Perangkat Lunak Terdaftar
              </span>
            </div>

            <ul className="divide-y divide-line">
              {COPYRIGHTS.map((item) => {
                const isCopied = copiedNo === item.number;
                return (
                  <li
                    key={item.number}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-subtle/60 transition-colors"
                  >
                    <div>
                      <h4 className="font-display text-base font-semibold text-ink">
                        {item.title}
                      </h4>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {item.type} &middot; {item.issuer} ({item.year})
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 self-start sm:self-center">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-subtle border border-line text-ink tabular-nums">
                        No. {item.number}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyNumber(item.number)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line bg-surface hover:border-accent-border text-xs font-medium text-ink-secondary hover:text-accent transition-colors"
                        aria-label={`Salin nomor pencatatan ${item.number}`}
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-accent" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{isCopied ? "Disalin" : "Salin"}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
