import AnchorLink from "../AnchorLink";

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const variants = {
  primary:
    "group bg-tech-blue text-white hover:bg-navy border border-tech-blue hover:border-navy dark:bg-tech-blue dark:hover:bg-navy dark:border-tech-blue",
  secondary:
    "group bg-transparent text-cyan border border-cyan hover:bg-cyan/10 hover:text-cyan dark:border-cyan dark:text-cyan dark:hover:bg-cyan/15 dark:hover:text-white",
  nav: "group bg-tech-blue text-white hover:bg-navy border border-tech-blue hover:border-navy text-sm px-5 py-2.5 dark:bg-tech-blue dark:hover:bg-navy",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onNavigate,
  external = false,
  onClick,
  showArrow,
}) {
  const shouldShowArrow = showArrow ?? (variant === "primary" || variant === "nav");
  const classes = `group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 ease-in-out ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {shouldShowArrow ? <ArrowIcon /> : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <AnchorLink href={href} className={classes} onNavigate={onNavigate}>
      {content}
    </AnchorLink>
  );
}
