import type { ReactNode } from "react";
import s from "./Section.module.css";

export function Section({ id, title, alt, children }: { id: string; title: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={alt ? `${s.section} ${s.alt}` : s.section}>
      <div className="container">
        <h2 id={`${id}-h`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
