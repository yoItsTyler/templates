import Link from "next/link";
import { CALENDLY_URL, SITE_NAME, routes } from "@/lib/site";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.grid}`}>
        <div>
          <p className={s.brand}>{SITE_NAME}</p>
          <p className="muted">Custom software and SaaS development. Louisville, Kentucky. Serving the United States.</p>
          <p><a href={CALENDLY_URL}>Book a consultation</a></p>
        </div>
        <nav aria-label="Footer">
          <ul className={s.links}>
            {routes.filter((r) => r.path !== "/").map((r) => (
              <li key={r.path}><Link href={r.path}>{r.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container"><p className="muted">&copy; {SITE_NAME}</p></div>
    </footer>
  );
}
