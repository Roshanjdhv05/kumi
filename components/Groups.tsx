"use client";
import { useState } from "react";
const ex: Record<string, [string, string[]]> = {
  Work: ["Documents, spreadsheets and work apps", ["Reports", "Budget.xlsx", "Word", "Email", "Meeting notes"]],
  Development: ["Editors, project folders and tools", ["Code editor", "api-server", "web-app", "Terminal", "Docs"]],
  Personal: ["Photos, videos and personal files", ["Photos", "Trips", "Videos", "Music", "Scans"]],
  Favorites: ["Frequently used apps and shortcuts", ["Browser", "Notes", "Calculator", "Downloads", "Settings"]],
};
export default function Groups() {
  const [k, setK] = useState("Work");
  return (<div className="gx"><div role="tablist" aria-label="Group examples">{Object.keys(ex).map((n) => (
    <button key={n} role="tab" aria-selected={k === n} aria-controls="gp" onClick={() => setK(n)}>{n}</button>))}</div>
    <div id="gp" role="tabpanel" className="gcard" key={k}><b>{k}</b><span>{ex[k][0]}</span>
      <ul>{ex[k][1].map((i) => <li key={i}>{i}</li>)}</ul><small>Illustrative example of a group. Items are references; originals stay put.</small></div></div>);
}
