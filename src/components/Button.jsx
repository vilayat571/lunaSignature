import { Link } from "react-router-dom";

const styles = {
  solid: "bg-bronze text-white hover:bg-bronze-dark",
  outline: "border border-bronze text-ink hover:bg-sand",
  light: "bg-white text-ink hover:bg-cream",
  ghost: "border border-white/60 bg-white/15 text-white backdrop-blur hover:bg-white/25",
};

// Use `to` for pages on this site, `href` for outside links (opens a new tab).
export default function Button({ to, href, variant = "solid", className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-medium transition-colors ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  return <button className={cls} {...rest}>{children}</button>;
}
