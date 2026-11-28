import { Breadcrumbs } from "./Breadcrumbs";
import { getRoute } from "@/lib/site";
import s from "./PageHeader.module.css";

/** Breadcrumbs + the page's single H1 (from lib/site.ts) + optional 40-70 word direct answer. */
export function PageHeader({ path, answer }: { path: string; answer?: string }) {
  return (
    <header className={s.header}>
      <div className="container">
        <Breadcrumbs path={path} />
        <h1 className={s.h1}>{getRoute(path).h1}</h1>
        {answer && <p className="lead">{answer}</p>}
      </div>
    </header>
  );
}
