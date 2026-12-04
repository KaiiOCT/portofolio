const VARIANTS = {
  primary:
    "bg-accent text-on-accent border-transparent hover:bg-accent-hover shadow-sm",
  secondary:
    "bg-surface text-ink border-line-strong hover:bg-surface-hover",
  ghost:
    "bg-transparent text-ink-secondary border-line hover:border-line-strong hover:text-ink",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border text-sm font-semibold transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none";

  const classes = `${base} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`;

  if (as === "a") {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={props.type ?? "button"} className={classes} {...props}>
      {children}
    </button>
  );
}
