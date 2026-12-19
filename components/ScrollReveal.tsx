'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './ScrollReveal.module.css';

export default function ScrollReveal({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'pending' | 'ready' | 'visible'>('pending');

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('visible');
          observer.disconnect();
        } else {
          setState('ready');
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const revealClass = state === 'ready' ? styles.ready : state === 'visible' ? styles.visible : '';

  return <div ref={elementRef} className={`${styles.reveal} ${revealClass} ${className ?? ''}`}>{children}</div>;
}
