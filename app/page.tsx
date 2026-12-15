import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Groups from "@/components/Groups";
import VideoLoop from "@/components/VideoLoop";
import { faqs } from "@/lib/content";

const shot = (src: string, alt: string, p = false) => <Image src={src} alt={alt} width={1917} height={1075} sizes="(max-width:900px) 100vw, 60vw" priority={p} />;
const more: [string, string][] = [
["Desktop Profiles","Separate setups for work and personal use, plus local backup and restore."],
["Edge Panels","Panels that dock to monitor edges, with optional auto-hide and multi-monitor-aware layouts."],
["Widgets","Flip Clock, Morph Clock and Living Forest on your desktop."],
["Live Mascots","An interactive Living Forest: plant, water, harvest, shop and expand your land."],
["Favorites","Mark groups and search results you reach for most."],
["Appearance","Dock-style icon magnification, glass, tint, blur, glow and color themes."],
["Music Groups","Group music with now-playing controls where Windows media sessions support it."],
["Recent Items & Auto-organization","Both optional. Rules add or update references and never move originals."],
];
const walls: [string, string, string, string][] = [
["mouse_reveal","Mouse Reveal","Move the mouse to open an organic window onto a hidden second layer.","Mouse Reveal wallpaper: moving the cursor reveals a hidden image layer"],
["scratch_reveal","Scratch Reveal","Scratch the wallpaper to uncover a different world underneath.","Scratch Reveal wallpaper: scratching uncovers another image"],
["water_repeal","Water Ripple Reveal","Click like touching water; ripples spread and reveal another wallpaper.","Water Ripple Reveal wallpaper: ripples reveal a second image"],
];
const sf: [string, string, string, string][] = [["Falling snow","Adjustable intensity, speed and wind."],["Accumulation","Snow settles and drifts on window edges."],["Interactive","Shake windows to release snow, roll snowballs."],["Snowmen","Stack three large snowballs to build one automatically."]].map(([a,b])=>[a,b,"",""]);

export default function Home() {
  return (<>
    <Nav />
    <main id="main">
      <section className="hero"><div className="wrap">
        <div className="hcopy">
          <p className="tag"><Image src="/kumi-mark.png" alt="" width={28} height={28} /> Your Desktop. Your Space.</p>
          <h1>Your Desktop. Finally Under Control.</h1>
          <p className="lede">Organize your apps, files and folders into beautiful desktop groups. Find anything instantly with Universal Search. Make your Windows desktop work the way you do.</p>
          <div className="cta"><Download /><a className="btn sec" href="#features">Explore Features</a></div>
        </div>
        <div className="hvis"><div className="frame float">{shot("/shot-overview.png", "KUMI app overview showing groups, organized items, active profile, quick group creation and recent activity", true)}</div>
          <Image className="orb o1" src="/search-icon.png" alt="" width={220} height={206} /></div>
      </div>
      <ul className="wrap pillars" id="features"><li><b>Organize</b> your digital workspace</li><li><b>Find</b> anything quickly</li><li><b>Personalize</b> your desktop</li></ul></section>

      <section id="groups" className="main1" aria-labelledby="g1"><div className="wrap">
        <Reveal><p className="badge">Feature 01 · Desktop Groups</p><h2 id="g1">Everything in Its Place. Right on Your Desktop.</h2>
          <p className="lead2">Bring your files, folders and applications together into customizable floating groups. Keep everything organized, accessible and exactly where you need it.</p></Reveal>
        <Reveal className="big"><div className="frame">{shot("/shot-desktop.png", "A KUMI desktop with a Project folder group, an App group, a music group and a Living Forest widget over a sunset wallpaper")}</div></Reveal>
        <div className="two"><Reveal><ul className="ticks">{["Groups for files, folders, applications or a mix","Drag and drop items into groups","Move, resize, expand, collapse and lock groups","Customize each group’s appearance","Open files and apps in a click","Keep parts of your desktop independent"].map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="callout">KUMI organizes references to local files and folders. It does not normally move or copy the originals when you add them to a group.</p></Reveal>
          <Reveal delay={120}><Groups /></Reveal></div>
      </div></section>

      <section id="search" className="main2" aria-labelledby="s1"><div className="wrap">
        <Reveal><p className="badge">Feature 02 · Universal Search</p><h2 id="s1">Find Anything. Without Searching Everywhere.</h2>
          <p className="lead2">One powerful search engine for your Windows computer. Find applications, files, folders, images, videos and documents from one place.</p></Reveal>
        <Reveal className="big"><div className="frame">{shot("/shot-results.png", "Universal Search results for “preview” showing matching folders, with open, copy, rename and add-to-group actions")}</div></Reveal>
        <div className="two"><Reveal><div className="frame">{shot("/shot-search.png", "Universal Search home with category filters, recent searches and Quick Access apps")}</div></Reveal>
          <Reveal delay={120}><ul className="ticks">{["Local search on your own PC, not the internet","Filter by apps, folders, images and videos","See details and locations for each result","Open, open location, copy file or path, rename, delete, add to group","Recent searches and Quick Access","Local index with a one-click reindex"].map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="callout">The index covers names and file metadata. It does not read document contents.</p></Reveal></div>
        <Reveal className="hl2"><div className="frame">{shot("/shot-apps.png", "Search filtered to Apps with Visual Studio Code selected and its actions panel")}</div></Reveal>
      </div></section>

      <section className="how"><div className="wrap"><Reveal><h2 className="c">How KUMI works</h2></Reveal>
        <ol>{[["Organize","Create floating groups for your applications, files and folders."],["Find","Use Universal Search to locate anything on your computer."],["Personalize","Customize your desktop with visual effects, wallpapers and additional tools."]].map(([h, t], i) => <Reveal key={h} delay={i * 100}><li><span>0{i + 1}</span><h3>{h}</h3><p>{t}</p></li></Reveal>)}</ol></div></section>

      <section id="wallpaper" className="wrap" aria-labelledby="w1"><Reveal><h2 id="w1" className="c">Your Wallpaper. More Than Just a Picture.</h2>
        <p className="lead2 c">Bring your desktop to life with interactive wallpaper effects that respond to your movement and interactions.</p></Reveal>
        <div className="vids">{walls.map(([f, h, t, a], i) => <Reveal key={f} delay={i * 90}><div className="vcard"><VideoLoop src={`/${f}.mp4`} poster={`/poster-${f}.jpg`} w={1896} h={1078} label={a} /><h3>{h}</h3><p>{t}</p></div></Reveal>)}</div>
        <p className="c note2">Depth Wallpapers add layered depth movement, accept imported images and video, and let you save creations. Effects depend on your Windows setup.</p></section>

      <section className="snow" aria-labelledby="wi"><div className="wrap"><Reveal><h2 id="wi" className="c">Bring Winter to Your Desktop.</h2>
        <p className="lead2 c">Turn your desktop into a beautiful winter environment with falling snow, snowy decorations and interactive seasonal effects.</p></Reveal>
        <Reveal className="big"><div className="frame dark"><VideoLoop src="/winter_.mp4" poster="/poster-winter_.jpg" w={1894} h={1074} label="Winter Wonderland: snow falls and settles on windows, with decorations and interactive snow on the desktop" /></div></Reveal>
        <ul className="sf">{sf.map(([h, t]) => <li key={h}><b>{h}</b><span>{t}</span></li>)}</ul><p className="c note2">Winter Wonderland also includes festive decorations. It is optional and off until you enable it.</p></div></section>

      <section className="wrap" aria-labelledby="more"><Reveal><h2 id="more" className="c sm2">And a few more things</h2></Reveal>
        <div className="grid mini">{more.map(([h, t], i) => <Reveal key={h} delay={i * 40} className="card"><h3>{h}</h3><p>{t}</p></Reveal>)}</div></section>

      <section className="wrap priv" aria-labelledby="pv"><Reveal><div className="glass"><h2 id="pv">Your Desktop Stays Yours.</h2>
        <p>KUMI keeps your group references, app configuration and search index on your PC. No account and no cloud sync are implemented in the current version. Adding items to groups does not normally move or copy the originals, and the index never reads document contents.</p>
        <p>Optional Recent Items can use Windows’ Recent list and newly visible app windows when enabled. It can’t see every file access and uses no kernel-level file-monitor driver.</p>
        <Link className="btn sec" href="/privacy">Read the privacy policy</Link></div></Reveal></section>

      <section id="faq" className="wrap faqs" aria-labelledby="fq"><Reveal><h2 id="fq" className="c">Questions, answered</h2></Reveal><Faq items={faqs} /></section>

      <section id="get" className="wrap end"><Reveal><div className="glass dark"><Image src="/kumi-mark.png" alt="" width={96} height={96} />
        <h2>Make Your Desktop Yours.</h2><p>Organize your workspace, find anything instantly and experience a better Windows desktop with KUMI.</p>
        <div className="cta mid"><Download light /><a className="btn ghost" href="#groups">Explore KUMI</a></div>
        <div className="frame mini">{shot("/shot-desktop.png", "A KUMI desktop with floating groups, a music widget and a Living Forest")}</div></div></Reveal></section>
    </main>
    <Footer />
  </>);
}
