"use client";
import { useState } from "react";
export default function Faq({ items }: { items: [string, string][] }) {
  const [o, setO] = useState<number | null>(0);
  return (<div className="faq">{items.map(([q, a], i) => (
    <div key={q} className={`qa ${o === i ? "on" : ""}`}>
      <h3><button id={`q${i}`} aria-expanded={o === i} aria-controls={`a${i}`} onClick={() => setO(o === i ? null : i)}>{q}<b aria-hidden="true" /></button></h3>
      <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="ans"><p>{a}</p></div>
    </div>))}</div>);
}
