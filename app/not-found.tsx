import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Lune Vista", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container" style={{ paddingBlock: "var(--space-6)" }}>
      <h1>Page not found</h1>
      <p>That page does not exist or has moved. Try one of these instead.</p>
      <ul>
        <li><Link href="/services">Our services</Link></li>
        <li><Link href="/pricing">Pricing</Link></li>
        <li><Link href="/contact">Contact us</Link></li>
      </ul>
    </section>
  );
}
