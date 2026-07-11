const FROM_CLASS = {
  left: "reveal-from-left",
  right: "reveal-from-right",
  bottom: "reveal-from-bottom",
};

/**
 * Scroll-reveal wrapper. Merges animation classes onto the rendered element
 * so grid/flex layouts stay intact.
 */
export default function Reveal({
  as: Tag = "div",
  from = "bottom",
  delay = 0,
  className = "",
  style,
  children,
  ...props
}) {
  const revealClass = FROM_CLASS[from] ?? FROM_CLASS.bottom;

  return (
    <Tag
      className={[revealClass, className].filter(Boolean).join(" ")}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
