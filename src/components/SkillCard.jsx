import { motion } from "framer-motion";
import { Code2, Database, Plug, Wrench } from "lucide-react";

const CATEGORY_ICONS = {
  backend: Code2,
  database: Database,
  integrations: Plug,
  tools: Wrench,
};

export default function SkillCard({ category, index }) {
  const Icon = CATEGORY_ICONS[category.id] ?? Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface border border-line rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-line-strong transition-colors"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-subtle border border-line grid place-items-center text-accent">
              <Icon className="w-4 h-4" />
            </span>
            <h3 className="font-display text-lg font-semibold text-ink">
              {category.title}
            </h3>
          </div>
          <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded bg-subtle border border-line text-ink-muted">
            {category.focus}
          </span>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed">
          {category.description}
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2" aria-label={`Teknologi ${category.title}`}>
        {category.items.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-subtle border border-line"
          >
            <span className="text-sm font-semibold text-ink">{skill.name}</span>
            <span className="font-mono text-[11px] text-ink-muted truncate">
              {skill.context.split("·")[0].trim()}
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
