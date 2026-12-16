'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { siteAssets } from '@/lib/site-assets';
import styles from './LimitedOfferPopup.module.css';

const storageKey = 'huu-promotional-popup-seen';

export function LimitedOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = window.localStorage.getItem(storageKey) === 'true'; } catch {}
    if (seen) return;
    const timeout = window.setTimeout(() => setIsOpen(true), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        try { window.localStorage.setItem(storageKey, 'true'); } catch {}
      }
      if (event.key === 'ArrowLeft') setSlideIndex(index => (index - 1 + siteAssets.promotions.length) % siteAssets.promotions.length);
      if (event.key === 'ArrowRight') setSlideIndex(index => (index + 1) % siteAssets.promotions.length);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', closeOnEscape); };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || siteAssets.promotions.length < 2) return;
    const interval = window.setInterval(() => setSlideIndex(index => (index + 1) % siteAssets.promotions.length), 6000);
    return () => window.clearInterval(interval);
  }, [isOpen]);

  const closePopup = () => {
    setIsOpen(false);
    try { window.localStorage.setItem(storageKey, 'true'); } catch {}
  };

  if (!isOpen) return null;
  const promotion = siteAssets.promotions[slideIndex];

  return (
    <div className={styles.overlay}>
      <button type="button" className={styles.backdrop} aria-label="Close promotion" onClick={closePopup} />
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="promotion-title" aria-describedby="promotion-description">
        <div className={styles.header}>
          <div><p className={styles.eyebrow}>Island Promotion</p><h2 id="promotion-title">{promotion.title}</h2></div>
          <button ref={closeButtonRef} type="button" className={styles.close} aria-label="Close promotion" onClick={closePopup}><span aria-hidden="true">&times;</span></button>
        </div>
        <p id="promotion-description" className={styles.description}>{promotion.description}</p>
        <Image src={promotion.image} alt={`${promotion.title} promotional placeholder`} width={1790} height={2240} className={styles.poster} priority />
        {siteAssets.promotions.length > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous promotion" onClick={() => setSlideIndex(index => (index - 1 + siteAssets.promotions.length) % siteAssets.promotions.length)}>←</button>
            <div aria-label="Promotion slides">{siteAssets.promotions.map((item, index) => <button type="button" key={item.title} className={index === slideIndex ? styles.activeDot : ''} aria-label={`Show promotion ${index + 1}`} aria-current={index === slideIndex ? 'true' : undefined} onClick={() => setSlideIndex(index)} />)}</div>
            <button type="button" aria-label="Next promotion" onClick={() => setSlideIndex(index => (index + 1) % siteAssets.promotions.length)}>→</button>
          </div>
        )}
        <Link href={promotion.href} className={styles.action} onClick={closePopup}>{promotion.actionLabel}</Link>
      </section>
    </div>
  );
}
