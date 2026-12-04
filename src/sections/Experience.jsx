import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { EXPERIENCES } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-line py-20 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <SectionHeading
          id="experience-heading"
          eyebrow="03 / Pengalaman"
          title="Pengalaman magang dan asisten praktikum."
          description="Magang dua semester sebagai Backend Developer di CoE Smart Tourism and Hospitality serta asisten praktikum pada empat mata kuliah di Telkom University."
          className="mb-12"
        />

        <div className="divide-y divide-line border-t border-b border-line">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <div className="lg:col-span-4 min-w-0 space-y-2">
                <p className="font-mono text-xs font-medium text-accent tabular-nums">
                  {exp.period}
                </p>
                <h3 className="font-display text-xl font-bold text-ink">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-ink-secondary">
                  {exp.organization}
                </p>
                <span className="inline-block font-mono text-[11px] px-2.5 py-1 rounded bg-subtle border border-line text-ink-muted">
                  {exp.type}
                </span>
              </div>

              <div className="lg:col-span-8 min-w-0 space-y-4">
                <p className="text-base text-ink font-medium leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2 text-sm sm:text-base text-ink-secondary list-disc pl-5">
                  {exp.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-1.5" aria-label="Teknologi yang digunakan">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-subtle border border-line text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
