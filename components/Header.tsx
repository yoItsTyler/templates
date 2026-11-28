import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { NavLinks } from "./SiteNav";
import s from "./Header.module.css";

export function Header() {
  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.brand}>{SITE_NAME}</Link>
        <nav aria-label="Primary" className={s.desktop}>
          <NavLinks />
        </nav>
        <details className={s.mobile}>
          <summary>Menu</summary>
          <nav aria-label="Primary mobile" className={s.panel}>
            <NavLinks />
          </nav>
        </details>
      </div>
    </header>
  );
}
