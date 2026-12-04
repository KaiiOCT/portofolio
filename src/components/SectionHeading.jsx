import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-2.5">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
