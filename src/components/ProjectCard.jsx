import { motion } from "framer-motion";
import { ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import ProjectVisual from "./ProjectVisual";

function ProjectActions({ githubUrl, demoUrl }) {
  const hasLinks = Boolean(githubUrl || demoUrl);

  if (!hasLinks) {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
        <Lock className="w-3.5 h-3.5" />
        <span>Repositori / tautan live tersedia atas permintaan</span>
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-ink transition-colors"
        >
          <GitHubIcon className="w-4 h-4" />
          <span>Kode Sumber</span>
        </a>
      )}
      {demoUrl && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
        >
          <span>Demo Live</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  if (project.featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group lg:col-span-2 bg-surface border border-accent-border rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-accent transition-colors"
      >
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium px-2.5 py-1 rounded bg-subtle border border-line text-ink-secondary">
              {project.category}
            </span>
            {project.copyrightNo && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium px-2.5 py-1 rounded bg-accent-soft border border-accent-border text-accent">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>HKI #{project.copyrightNo}</span>
              </span>
            )}
          </div>

          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {project.title}
            </h3>
            <p className="font-mono text-sm text-accent mt-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-ink-secondary leading-relaxed">
            {project.summary}
          </p>

          <ul className="space-y-2 text-sm text-ink-secondary list-disc pl-5">
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-2" aria-label="Teknologi yang digunakan">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 rounded bg-subtle border border-line text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2 border-t border-line">
            <ProjectActions
              githubUrl={project.githubUrl}
              demoUrl={project.demoUrl}
            />
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <ProjectVisual type={project.visualType} />
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-surface border border-line rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-line-strong transition-colors"
    >
      <div className="space-y-4">
        <ProjectVisual type={project.visualType} />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-ink-muted">
            {project.category}
          </span>
          {project.copyrightNo && (
            <span className="inline-flex items-center gap-1 font-mono text-xs px-2 py-0.5 rounded bg-accent-soft border border-accent-border text-accent">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>HKI #{project.copyrightNo}</span>
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-ink">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-ink-muted mt-0.5">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed">
          {project.summary}
        </p>

        <ul className="space-y-1.5 text-sm text-ink-secondary list-disc pl-5">
          {project.features.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap gap-1.5" aria-label="Teknologi yang digunakan">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 rounded bg-subtle border border-line text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-line">
          <ProjectActions
            githubUrl={project.githubUrl}
            demoUrl={project.demoUrl}
          />
        </div>
      </div>
    </motion.article>
  );
}
