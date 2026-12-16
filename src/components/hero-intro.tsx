"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./brand-film.module.css";

const key = "rudacure:intro:v1";
export function HeroIntro({ locale }: { locale: "ko" | "en" }) {
  const player = useRef<HTMLVideoElement | null>(null);
  const [state, setState] = useState<"idle" | "paused" | "playing" | "failed">("idle");
  const ko = locale === "ko";
  const playing = state === "playing";
  const label = playing ? (ko ? "배경 영상 일시정지" : "Pause background video") : (ko ? "배경 영상 재생" : "Play background video");

  useEffect(() => {
    const v = document.getElementById("intro-film") as HTMLVideoElement | null;
    if (!v) return;
    player.current = v;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const data = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false, active = true, wantsPlay = false;
    try { wantsPlay = !reduced.matches && !data?.saveData && !sessionStorage.getItem(key); } catch { /* opt in only */ }
    function start() {
      if (!active || !v || !wantsPlay || document.hidden || !visible || document.querySelector('dialog[open]')) return;
      v.muted = true;
      if (!v.hasAttribute('src')) v.src = '/videos/brand/intro-v1.mp4';
      void v.play().catch(err => { if (active && err.name !== 'AbortError') wantsPlay = false; });
    }
    const sync = () => { if (document.hidden || !visible) v.pause(); else start(); };
    const show = () => {
      v.dataset.show = 'true';
      setState('playing');
      try { sessionStorage.setItem(key, '1'); } catch { /* optional */ }
    };
    const pause = () => { if (!v.ended && v.dataset.show) setState('paused'); };
    const end = () => {
      wantsPlay = false;
      delete v.dataset.show;
      v.pause();
      setState(v.error ? 'failed' : 'idle');
    };
    const toggle = () => {
      if (v.paused) { wantsPlay = true; start(); }
      else { wantsPlay = false; v.pause(); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(v);
    const handlers = { playing: show, pause, ended: end, error: end, 'intro-stop': end, 'intro-toggle': toggle };
    for (const [name, fn] of Object.entries(handlers)) v.addEventListener(name, fn);
    reduced.addEventListener('change', end);
    document.addEventListener('visibilitychange', sync);
    return () => {
      active = false;
      observer.disconnect();
      reduced.removeEventListener('change', end);
      document.removeEventListener('visibilitychange', sync);
      for (const [name, fn] of Object.entries(handlers)) v.removeEventListener(name, fn);
      v.pause();
      delete v.dataset.show;
      player.current = null;
    };
  }, []);

  if (state === 'failed') return null;
  return <button type="button" className={styles.toggle} title={label} aria-label={label} aria-controls="intro-film"
      onClick={() => player.current?.dispatchEvent(new Event('intro-toggle'))}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M4 3h3v12H4zm7 0h3v12h-3z" /> : state === 'paused' ? <path d="M5 2 16 9 5 16Z" /> : <path d="M9 2a7 7 0 1 1-6.9 8h2A5 5 0 1 0 6 5l2 2H1V0l3.5 3.5A7 7 0 0 1 9 2Z" />}
      </svg>
    </button>;
}
