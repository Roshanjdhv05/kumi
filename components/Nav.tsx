"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const links = [["/#features","Features"],["/#groups","Desktop Groups"],["/#search","Universal Search"],["/#wallpaper","Wallpaper Effects"],["/#faq","FAQ"],["/privacy","Privacy"]];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k);
  }, [open]);
  return (
    <header className="nav"><div className="wrap navin">
      <Link href="/" aria-label="KUMI home"><Image src="/kumi-logo.png" alt="KUMI" width={900} height={343} className="logo" priority /></Link>
      <nav aria-label="Primary"><ul id="menu" className={open ? "open" : ""}>
        {links.map(([h, t]) => <li key={h}><Link href={h} onClick={() => setOpen(false)}>{t}</Link></li>)}
      </ul></nav>
      <Link className="btn pri sm" href="/#get">Get KUMI</Link>
      <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="sr">{open ? "Close menu" : "Open menu"}</span><i aria-hidden="true" /></button>
    </div></header>);
}
