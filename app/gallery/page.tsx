'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { PageIntro } from '@/components/PageIntro';
import { siteAssets } from '@/lib/site-assets';

const captions = [
  'Hotel corridor placeholder', 'Restaurant atmosphere placeholder', 'Pool courtyard placeholder',
  'Afternoon hotel atmosphere', 'Pool lounge placeholder', 'Room interior placeholder',
  'Island view placeholder', 'Beachfront view placeholder', 'Aerial hotel view placeholder',
  'Poolside view placeholder', 'Swimming pool placeholder', 'Hotel interior placeholder'
] as const;

const captionFor = (index: number) => captions[index] ?? `Hotel gallery photo ${index + 1}`;

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') setActiveIndex(index => index === null ? null : (index - 1 + siteAssets.gallery.length) % siteAssets.gallery.length);
      if (event.key === 'ArrowRight') setActiveIndex(index => index === null ? null : (index + 1) % siteAssets.gallery.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKeyDown); };
  }, [activeIndex]);

  return (
    <>
      <PageIntro className="editorial-hero--gallery" eyebrow="Hotel Gallery" title="A view of island life." description="A configurable photo library for the hotel’s approved beachfront, room, dining, and facility imagery." />
      <section className="content-wrap">
        <div className="gallery-grid">
          {siteAssets.gallery.map((src, index) => (
            <button type="button" className="gallery-grid__item" key={src} onClick={() => setActiveIndex(index)} aria-label={`Open photograph: ${captionFor(index)}`}>
              <Image src={src} alt={captionFor(index)} fill sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw" className="object-cover" />
            </button>
          ))}
        </div>
      </section>
      {activeIndex !== null && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Hotel photograph viewer">
          <button type="button" className="gallery-lightbox__backdrop" aria-label="Close photograph viewer" onClick={() => setActiveIndex(null)} />
          <button type="button" className="gallery-lightbox__close" aria-label="Close" onClick={() => setActiveIndex(null)}>×</button>
          <button type="button" className="gallery-lightbox__nav gallery-lightbox__prev" aria-label="Previous photograph" onClick={() => setActiveIndex((activeIndex - 1 + siteAssets.gallery.length) % siteAssets.gallery.length)}>←</button>
          <div className="gallery-lightbox__image">
            <Image src={siteAssets.gallery[activeIndex]} alt={captionFor(activeIndex)} fill sizes="100vw" className="object-contain" priority />
          </div>
          <button type="button" className="gallery-lightbox__nav gallery-lightbox__next" aria-label="Next photograph" onClick={() => setActiveIndex((activeIndex + 1) % siteAssets.gallery.length)}>→</button>
          <p className="gallery-lightbox__caption">{captionFor(activeIndex)} · {activeIndex + 1} / {siteAssets.gallery.length}</p>
        </div>
      )}
    </>
  );
}
