'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const slides = [
  { src: '/images/main_slider1.jpg', alt: 'Teras kamar Hu’u dengan detail kayu dan atap alang-alang' },
  { src: '/images/main_slider2.jpg', alt: 'Restoran tepi pantai Hu’u dengan suasana santai' },
  { src: '/images/main_slider3.jpg', alt: 'Pemandangan area hotel, kolam renang, dan kamar' },
  { src: '/images/main_slider4.jpg', alt: 'Suasana hotel dan kolam renang saat senja' },
  { src: '/images/main_slider5.jpg', alt: 'Kolam renang hotel dengan area bersantai di tepi kolam' },
  { src: '/images/main_slider6.jpg', alt: 'Interior kamar mandi dengan sentuhan alami' }
];

type SlideDirection = 'next' | 'previous';

export default function HomeHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('next');
  const nextIndex = (activeIndex + 1) % slides.length;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setPreviousIndex(activeIndex);
      setSlideDirection('next');
      setActiveIndex((activeIndex + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex]);

  const changeSlide = (direction: number) => {
    setSlideDirection(direction > 0 ? 'next' : 'previous');
    setPreviousIndex(activeIndex);
    setActiveIndex((activeIndex + direction + slides.length) % slides.length);
  };

  const selectSlide = (index: number) => {
    if (index === activeIndex) return;
    setSlideDirection(index > activeIndex ? 'next' : 'previous');
    setPreviousIndex(activeIndex);
    setActiveIndex(index);
  };

  return (
    <section className="home-hero" aria-label="Galeri Hu’u Beach Front Hotel">
      <Image
        key={slides[activeIndex].src}
        src={slides[activeIndex].src}
        alt={slides[activeIndex].alt}
        fill
        sizes="100vw"
        priority={activeIndex === 0}
        className={`home-image home-hero__image${previousIndex === null ? '' : ` home-hero__image--enter-${slideDirection}`}`}
      />
      {previousIndex !== null && (
        <Image
          key={slides[previousIndex].src}
          src={slides[previousIndex].src}
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className={`home-image home-hero__image home-hero__image--exit-${slideDirection}`}
        />
      )}
      <Image
        src={slides[nextIndex].src}
        alt=""
        fill
        sizes="100vw"
        priority
        aria-hidden="true"
        className="home-image home-hero__preload"
      />
      <div className="home-hero__shade" />
      <div className="home-hero__content">
        <div className="home-hero__copy">
          <span className="home-eyebrow">Gili Trawangan, Lombok, Indonesia</span>
          <h1>Place When U Can See Sunrise and Sunset in the Same Place</h1>
          <p>An intimate bamboo and natural wood sanctuary on the shores of Gili Trawangan—where morning light rises over the sea and evening dusk settles on the same quiet sand.</p>
        </div>
        <div className="home-hero__actions">
          <Link className="home-button home-button--accent" href="/rooms">Explore Rooms</Link>
          <Link className="home-button home-button--outline" href="/book-now">Book Your Stay</Link>
        </div>
        <a className="home-scroll-link" href="#welcome">↓ <span>Scroll to discover</span></a>
      </div>

      <div className="home-slider-controls" aria-label="Kontrol slider">
        <button type="button" className="home-slider-arrow" onClick={() => changeSlide(-1)} aria-label="Foto sebelumnya">←</button>
        <div className="home-slider-dots" aria-label="Pilih foto">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`home-slider-dot${index === activeIndex ? ' is-active' : ''}`}
              onClick={() => selectSlide(index)}
              aria-label={`Tampilkan foto ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
        <span className="home-slider-count" aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <button type="button" className="home-slider-arrow" onClick={() => changeSlide(1)} aria-label="Foto berikutnya">→</button>
      </div>
    </section>
  );
}
