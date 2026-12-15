import { DOWNLOAD_URL } from "@/lib/site";
export default function Download({ light = false }: { light?: boolean }) {
  if (DOWNLOAD_URL) return <a className="btn pri" href={DOWNLOAD_URL}>Get KUMI for Windows</a>;
  return (<span className={`dl ${light ? "light" : ""}`}><span className="btn pri off" role="note" aria-disabled="true">Get KUMI for Windows</span>
    <small>Download link coming soon. [PLACEHOLDER: set DOWNLOAD_URL in lib/site.ts]</small></span>);
}
