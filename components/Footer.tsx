import Image from "next/image";
import Link from "next/link";
import { OWNER, SUPPORT_EMAIL } from "@/lib/site";
export default function Footer() {
  return (<footer className="foot"><div className="wrap">
    <Image src="/kumi-logo.png" alt="KUMI" width={900} height={343} className="logo" /><p>Your Desktop. Your Space.</p>
    <p><Link href="/#features">Features</Link> · <Link href="/#groups">Desktop Groups</Link> · <Link href="/#search">Universal Search</Link> · <Link href="/#wallpaper">Wallpaper Effects</Link></p>
    <p>© {new Date().getFullYear()} {OWNER}. All rights reserved.</p>
    <p>Support: {SUPPORT_EMAIL}</p>
    <p><Link href="/privacy">Privacy policy</Link> · <Link href="/#faq">FAQ</Link></p></div></footer>);
}
