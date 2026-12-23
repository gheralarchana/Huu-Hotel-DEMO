import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ReviewFeed } from './ReviewFeed';
import styles from './guest-review.module.css';

export const metadata: Metadata = {
  title: "Guest Experiences | HU'U BeachFront Hotel",
  description: "Explore sample hotel and restaurant reviews for HU'U BeachFront Hotel in Gili Trawangan."
};

export default function GuestReviewPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/main_slider1.jpg"
          alt="Beachfront dining terrace and shoreline at HU’U BeachFront Hotel"
          fill
          loading="eager"
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>Stories from the island</span>
          <h1>Guest Experiences</h1>
          <p>Discover what our guests say about their unforgettable moments at HU&apos;U BeachFront Hotel.</p>
        </div>
      </section>
      <ReviewFeed />
    </div>
  );
}
