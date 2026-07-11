export default function SectionHeading({ label, title, subtitle, id, align = "center" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <header className={`mb-12 max-w-3xl ${alignment}`}>
      {label ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-tech-blue transition-colors duration-300 dark:text-cyan">
          {label}
        </p>
      ) : null}
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-navy transition-colors duration-300 md:text-4xl dark:text-white"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-charcoal/75 transition-colors duration-300 md:text-lg dark:text-slate-200">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
