'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { promotions } from '@/data/promotions';
import styles from './LimitedOfferPopup.module.css';

const storageKey = 'huu-promotional-popup-seen-this-session';

function markPromotionAsSeen() {
  try {
    window.sessionStorage.setItem(storageKey, 'true');
  } catch (error) {
    console.error('Unable to save the promotional popup session state.', error);
  }
}

export function LimitedOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(storageKey) === 'true';
    } catch (error) {
      console.error('Unable to read the promotional popup session state.', error);
    }

    if (alreadySeen) return;

    const timeout = window.setTimeout(() => {
      markPromotionAsSeen();
      setIsOpen(true);
    }, 1200);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && previouslyFocused !== document.body) previouslyFocused.focus();
    };
  }, [isOpen]);

  const closePopup = () => setIsOpen(false);
  const moveSlide = (direction: number) => {
    setSlideIndex(index => (index + direction + promotions.length) % promotions.length);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePopup();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveSlide(-1);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveSlide(1);
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    if (!focusableElements?.length) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  if (!isOpen) return null;

  const promotion = promotions[slideIndex];
  const slideNumber = String(slideIndex + 1).padStart(2, '0');
  const slideTotal = String(promotions.length).padStart(2, '0');

  return (
    <div className={styles.overlay}>
      <button type="button" className={styles.backdrop} aria-label="Close promotional dialog" onClick={closePopup} />
      <section
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promotion-title"
        aria-describedby="promotion-description"
        onKeyDown={handleDialogKeyDown}
      >
        <button ref={closeButtonRef} type="button" className={styles.close} aria-label="Close promotion" onClick={closePopup}>
          <span aria-hidden="true">&times;</span>
        </button>
        <div className={styles.slide} key={promotion.id} aria-live="polite" aria-atomic="true">
          <div className={styles.visual}>
            <Image src={promotion.image} alt={promotion.imageAlt} fill sizes="(max-width: 700px) 100vw, 48vw" />
          </div>
          <div className={styles.content}>
            <div className={styles.eyebrow}>Sample promotion <span>{slideNumber} / {slideTotal}</span></div>
            <span className={styles.highlight}>{promotion.highlight}</span>
            <h2 id="promotion-title">{promotion.title}</h2>
            <p id="promotion-description" className={styles.description}>{promotion.description}</p>
            <div className={styles.controls}>
              <button type="button" aria-label="Previous promotion" onClick={() => moveSlide(-1)}>←</button>
              <div className={styles.indicators} role="group" aria-label="Choose a promotion">
                {promotions.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    className={index === slideIndex ? styles.activeDot : ''}
                    aria-label={`Show promotion ${index + 1}: ${item.title}`}
                    aria-current={index === slideIndex ? 'true' : undefined}
                    onClick={() => setSlideIndex(index)}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next promotion" onClick={() => moveSlide(1)}>→</button>
            </div>
            <Link href={promotion.href} className={styles.action} onClick={closePopup}>{promotion.actionLabel}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
