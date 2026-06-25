import { useSmoothScroll } from "../hooks/useSmoothScroll";

/**
 * In-page anchor link with smooth scroll and sticky-header offset.
 */
export default function AnchorLink({ href, className, children, onNavigate, ...props }) {
  const { handleAnchorClick } = useSmoothScroll();

  return (
    <a
      href={href}
      className={className}
      onClick={(event) => handleAnchorClick(event, href, onNavigate)}
      {...props}
    >
      {children}
    </a>
  );
}
