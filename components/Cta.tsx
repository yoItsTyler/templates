import Link from "next/link";
import s from "./Cta.module.css";

interface Props {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}

export function Cta({
  title = "Tell us about your project",
  body = "Share what you are building, your budget range and your timeline. We will tell you honestly whether and how we can help.",
  primary = { href: "/contact", label: "Start a project" },
  secondary = { href: "/pricing", label: "See pricing" },
}: Props) {
  return (
    <section aria-labelledby="cta-h" className={s.cta}>
      <div className="container">
        <h2 id="cta-h">{title}</h2>
        <p>{body}</p>
        <div className={s.row}>
          <Link className="btn" href={primary.href}>{primary.label}</Link>
          <Link className="btn btn-secondary" href={secondary.href}>{secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}
