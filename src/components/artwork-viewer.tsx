'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import styles from './artwork.module.css';

type Props = { src: string; width: number; height: number; alt: string; title: string;
  credit: string; museum: string; open: string; close: string; children: ReactNode };

export function ArtworkViewer(props: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <button type="button" className={styles.enlarge} aria-haspopup="dialog"
        aria-label={`${props.open}: ${props.title}`}
        onClick={() => { setLoaded(true); dialog.current?.showModal(); }}>
        {props.children}
        <span aria-hidden="true">＋</span>
      </button>
      <dialog ref={dialog} aria-label={props.title} className={styles.viewer}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <button type="button" onClick={() => dialog.current?.close()}>{props.close} ×</button>
        {loaded && <Image src={props.src} width={props.width} height={props.height} unoptimized loading="eager" alt={props.alt} />}
        <p>{props.credit}<br /><bdi>{props.museum} · CC0</bdi></p>
      </dialog>
    </>
  );
}
