"use client";

import { useRef, useState } from "react";
import { HeroIntro } from "./hero-intro";
import styles from "./brand-film.module.css";

const films = {
  ko: { url: "/videos/brand/rudacure-ko-v2.1.mp4", label: "회사 소개 영상 보기", title: "루다큐어 회사 소개 영상", close: "닫기", error: "영상을 불러오지 못했습니다.", retry: "다시 시도" },
  en: { url: "/videos/brand/rudacure-en-v2.0.mp4", label: "Watch our film", title: "RudaCure company film", close: "Close", error: "The film could not be loaded.", retry: "Try again" },
};

export function BrandFilm({ locale }: { locale: keyof typeof films }) {
  const film = films[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  function play() {
    const video = player.current;
    if (!video || !dialog.current) return;
    document.getElementById('intro-film')?.dispatchEvent(new Event('intro-stop'));
    if (!dialog.current.open) dialog.current.showModal();
    setFailed(false);
    // Assign only after the visitor clicks. Keep native controls if autoplay is denied.
    video.src = film.url;
    void video.play().catch(() => {
      if (video.error && dialog.current?.open) setFailed(true);
    });
  }

  function stop() {
    const video = player.current;
    if (!video) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
    setFailed(false);
  }

  return (
    <>
      <div className="flex items-center gap-2">
      <HeroIntro locale={locale} />
      <button type="button" className={styles.trigger} onClick={play} aria-haspopup="dialog">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path d="M10 7.5 17 12 10 16.5Z" fill="var(--rc-surface)" />
        </svg>
        {film.label}
        <span className="num">05:00</span>
      </button>
      </div>
      <dialog ref={dialog} className={styles.viewer} aria-label={film.title} onClose={stop}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.bar}>
          <span>{film.title}</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            {film.close}
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 3 15 15M3 15 15 3" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </button>
        </div>
        {/* Both editions already include open captions in their own language. */}
        <video ref={player} controls playsInline preload="none" lang={locale} aria-label={film.title}
          hidden={failed} onError={() => { if (player.current?.hasAttribute("src")) setFailed(true); }} />
        {failed && <div className={styles.error} role="alert">
          {film.error}<button type="button" onClick={play}>{film.retry}</button>
        </div>}
      </dialog>
    </>
  );
}
