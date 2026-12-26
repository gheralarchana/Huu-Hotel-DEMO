import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { siteAssets } from '@/lib/site-assets';
import styles from './about-us.module.css';

const photos = siteAssets.about;

function AboutImage({
  src,
  alt,
  sizes,
  preload = false,
  loading
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  loading?: 'eager' | 'lazy';
}) {
  const imageLoadingProps = preload ? { preload: true } : loading ? { loading } : {};
  return <Image src={src} alt={alt} fill sizes={sizes} {...imageLoadingProps} className={styles.image} />;
}

export default function AboutUs() {
  return (
    <div className={`about-page ${styles.page}`}>
      <section className={styles.hero}>
        <AboutImage
          src="/images/aboutus.jpeg"
          alt="Poolside loungers and tropical greenery at HU'U Beach Front Hotel"
          sizes="100vw"
          preload
        />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          
          <span className={styles.heroEyebrow}>A slower pace by the sea</span>
          <h1>Discover HU&apos;U<br />Beach Front Hotel</h1>
          <p>A place where tropical beauty meets comfort, tranquility, and unforgettable moments.</p>
        </div>
      </section>

      <section className={styles.story} id="our-story">
        <div className={styles.storyGrid}>
          <ScrollReveal className={styles.storyPhotoWrap}>
            <div className={styles.storyPhoto}>
              <AboutImage
                src={photos.story}
                alt="A natural, open-air detail at HU'U Beach Front Hotel"
                sizes="(max-width: 800px) 100vw, 52vw"
              />
            </div>
            <span className={styles.photoNote}>Gili Trawangan, Lombok</span>
          </ScrollReveal>
          <ScrollReveal className={styles.storyCopy}>
            <span className={styles.eyebrow}>A story of hospitality</span>
            <h2>Our Story</h2>
            <p>
              Set along the shoreline of Gili Trawangan, HU&apos;U BeachFront Hotel is a welcoming place to
              settle into the island. Natural wood, open-air spaces, and tropical surroundings bring a
              sense of ease to every stay.
            </p>
            <p>
              Here, days unfold at their own pace: a quiet morning by the water, the warmth of genuine
              hospitality, and time to take in the beauty just beyond your door. It is an invitation to
              feel at home while discovering a little more of Lombok.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.experience}>
        <div className={styles.experienceHeading}>
          <div>
            <span className={styles.eyebrow}>A sense of place</span>
            <h2>Experience the Beauty of HU&apos;U</h2>
          </div>
          <p>From the first light on the water to the last moments of the day, find your own island rhythm.</p>
        </div>
        <ScrollReveal className={styles.gallery}>
          {photos.gallery.map((photo) => (
            <figure className={`${styles.galleryItem} ${styles[photo.layout]}`} key={photo.caption}>
              <div className={styles.galleryPhoto}>
                <AboutImage src={photo.src} alt={photo.alt} sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </ScrollReveal>
      </section>

      <section className={styles.location}>
        <ScrollReveal className={styles.locationCopy}>
          <span className={styles.eyebrow}>The island, just beyond</span>
          <h2>A Special Place in Gili Trawangan</h2>
          <p>
            On Gili Trawangan, the shoreline is part of everyday life. Step into the coastal atmosphere,
            enjoy the open horizon, and let the island set the pace of your stay.
          </p>
          <div className={styles.locationHighlight}>
            <span className={styles.locationMark} aria-hidden="true">
              <svg viewBox="0 0 32 32"><path d="M16 28s10-9.2 10-17a10 10 0 0 0-20 0c0 7.8 10 17 10 17Z" /><circle cx="16" cy="11" r="3" /></svg>
            </span>
            <div>
              <strong>Moments from Turtle Point</strong>
              <span>A much-loved part of the island&apos;s coastal beauty.</span>
            </div>
          </div>
          <Link className={styles.textLink} href="/location">
            Explore our location <span aria-hidden="true">↗</span>
          </Link>
        </ScrollReveal>
        <ScrollReveal className={styles.locationPhotoWrap}>
          <div className={styles.locationPhoto}>
            <AboutImage
              src={photos.location}
              alt="Aerial view of HU'U Beach Front Hotel and its tropical pool"
              sizes="(max-width: 800px) 100vw, 55vw"
            />
          </div>
          <span className={styles.locationCaption}>Gili Trawangan · Lombok, Indonesia</span>
        </ScrollReveal>
      </section>

      <section className={styles.cta}>
        <AboutImage src={photos.closing} alt="" sizes="100vw" loading="eager" />
        <div className={styles.ctaShade} />
        <ScrollReveal className={styles.ctaContent}>
          <span className={styles.heroEyebrow}>Your island escape</span>
          <h2>Your Escape Begins Here</h2>
          <p>Discover the beauty of Lombok and create unforgettable memories with us.</p>
          <div className={styles.ctaActions}>
            <Link className="home-button home-button--outline" href="/rooms">Explore Our Rooms</Link>
            <Link className="home-button home-button--accent" href="/book-now">Book Your Stay</Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
