import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { PROFILE } from "../data/profile";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-line py-20 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <SectionHeading
              id="about-heading"
              eyebrow="01 / Tentang Saya"
              title="Saya mengerjakan sisi server website: data, pencarian, pembayaran, dan chatbot."
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-ink-secondary leading-relaxed"
            >
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 bg-surface border border-line rounded-xl overflow-hidden"
            aria-label="Ringkasan profil developer"
          >
            <div className="px-5 py-3.5 border-b border-line bg-subtle flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Ringkasan Profil
              </span>
              <span className="font-mono text-xs text-accent">Ringkasan dari CV</span>
            </div>

            <dl className="divide-y divide-line">
              {PROFILE.ledger.map((item) => (
                <div key={item.label} className="px-5 py-4 flex flex-col gap-1">
                  <dt className="font-mono text-xs text-ink-muted">{item.label}</dt>
                  <dd className="text-sm font-semibold text-ink tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
