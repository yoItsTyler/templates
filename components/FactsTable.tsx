import type { ReactNode } from "react";
import s from "./FactsTable.module.css";

export interface Fact {
  label: string;
  value: ReactNode;
}

export function FactsTable({ caption, rows }: { caption: string; rows: Fact[] }) {
  return (
    <div className={s.wrap}>
      <table className={s.table}>
        <caption className={s.caption}>{caption}</caption>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
