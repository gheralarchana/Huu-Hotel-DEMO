'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import styles from './LimitedOfferPopup.module.css';

const pageViewsStorageKey = 'huu-limited-offer-page-views';

export function LimitedOfferPopup() {
  const pathname = usePathname();
  const lastPathname = useRef<string | null>(null);
  const lastShownPageView = useRef<number | null>(null);
  const [pageViews, setPageViews] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;

    const savedPageViews = Number(window.localStorage.getItem(pageViewsStorageKey));
    return Number.isInteger(savedPageViews) && savedPageViews >= 0 ? savedPageViews : 0;
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!pathname || pageViews === null || lastPathname.current === pathname) return;

    lastPathname.current = pathname;
    const nextPageViews = pageViews + 1;
    window.localStorage.setItem(pageViewsStorageKey, String(nextPageViews));
    setPageViews(nextPageViews);
  }, [pageViews, pathname]);

  useEffect(() => {
    if (isOpen || pageViews === null || pageViews % 2 === 0 || lastShownPageView.current === pageViews) return;

    const delay = pageViews === 1 ? 4500 : 1200;
    const timeout = window.setTimeout(() => {
      lastShownPageView.current = pageViews;
      setIsOpen(true);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isOpen, pageViews]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const closePopup = () => setIsOpen(false);

  return (
    <div className={styles.overlay}>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Tutup penawaran terbatas"
        onClick={closePopup}
      />
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="limited-offer-title"
        aria-describedby="limited-offer-description"
      >
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Penawaran terbatas</p>
            <h2 id="limited-offer-title">Penawaran spesial untuk Anda</h2>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label="Tutup penawaran terbatas"
            onClick={closePopup}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <p id="limited-offer-description" className={styles.description}>
          Nikmati penawaran spesial untuk liburan Anda di Hu&apos;u.
        </p>
        <Link href="/book-now" className={styles.posterLink} onClick={closePopup}>
          <Image
            src="/images/poster.jpeg"
            alt="Poster penawaran terbatas Hu'u Beach Front Hotel"
            width={1790}
            height={2240}
            className={styles.poster}
            priority
          />
        </Link>
        <Link href="/book-now" className={styles.action} onClick={closePopup}>
          Lihat Penawaran
        </Link>
      </section>
    </div>
  );
}
