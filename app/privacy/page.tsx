import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { policy } from "@/lib/content";
import { PRIVACY_UPDATED } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy Policy", description: "How the KUMI website and the KUMI Windows desktop app handle information.", alternates: { canonical: "/privacy" } };
export default function Privacy() {
  return (<><Nav /><main id="main" className="wrap doc">
    <Link href="/">← Back to home</Link>
    <h1>Privacy Policy</h1><p className="meta">Last updated: <mark>{PRIVACY_UPDATED}</mark></p>
    <p className="note"><strong>Draft notice:</strong> this policy must be reviewed by the responsible owner and qualified legal counsel before publication. Items in <mark>[BRACKETS]</mark> are placeholders.</p>
    <nav aria-label="Table of contents" className="toc"><h2>Contents</h2><ol>{policy.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ol></nav>
    {policy.map((s) => (<section key={s.id} id={s.id}><h2>{s.h}</h2>{s.p.map((t) => <p key={t}>{t}</p>)}</section>))}
  </main><Footer /></>);
}
