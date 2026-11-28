import Link from "next/link";
import { trail } from "@/lib/site";
import s from "./Breadcrumbs.module.css";

export function Breadcrumbs({ path }: { path: string }) {
  const items = trail(path);
  if (items.length < 2) return null;
  return (
    <nav aria-label="Breadcrumb" className={s.nav}>
      <ol className={s.list}>
        {items.map((r, i) => (
          <li key={r.path}>
            {i === items.length - 1 ? <span aria-current="page">{r.label}</span> : <Link href={r.path}>{r.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
