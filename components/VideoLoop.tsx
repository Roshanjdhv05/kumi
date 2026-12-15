"use client";
import { useEffect, useRef, useState } from "react";
export default function VideoLoop({ src, poster, w, h, label }: { src: string; poster: string; w: number; h: number; label: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return; }
    el.muted = true;
    const go = () => { el.play().catch(() => {}); };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? go() : el.pause()), { threshold: 0.2 });
    io.observe(el);
    el.addEventListener("canplay", go);
    const kick = () => { go(); };
    window.addEventListener("pointerdown", kick, { once: true });
    window.addEventListener("scroll", kick, { once: true, passive: true });
    document.addEventListener("visibilitychange", go);
    return () => { io.disconnect(); el.removeEventListener("canplay", go); window.removeEventListener("pointerdown", kick); window.removeEventListener("scroll", kick); document.removeEventListener("visibilitychange", go); };
  }, []);
  /* eslint-disable-next-line @next/next/no-img-element */
  if (still) return <img className="vid" src={poster} width={w} height={h} alt={label} />;
  return <video ref={v} className="vid" src={src} poster={poster} width={w} height={h} autoPlay muted loop playsInline preload="auto" disablePictureInPicture controlsList="nodownload noplaybackrate noremoteplayback" tabIndex={-1} role="img" aria-label={label} />;
}
