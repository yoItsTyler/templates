import Link from "next/link";
import { routesIn } from "@/lib/site";
import s from "./Header.module.css";

/** Primary links; the Services group is nested under the Services link. */
export function NavLinks() {
  const services = routesIn("services");
  return (
    <ul className={s.list}>
      {routesIn("primary").map((r) => (
        <li key={r.path}>
          <Link href={r.path}>{r.label}</Link>
          {r.path === "/services" && (
            <ul className={s.sub}>
              {services.map((x) => (
                <li key={x.path}><Link href={x.path}>{x.label}</Link></li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
