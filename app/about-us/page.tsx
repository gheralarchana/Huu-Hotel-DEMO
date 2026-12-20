import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { siteAssets } from '@/lib/site-assets';
import styles from './about-us.module.css';

const photos = siteAssets.about;

const principles = [
  {
    number: '01',
    icon: 'hospitality',
    title: 'Authentic Hospitality',
    description: 'Warm, genuine service that makes every guest feel welcome.'
  },
  {
    number: '02',
    icon: 'serenity',
    title: 'Natural Serenity',
    description: 'A slower rhythm, surrounded by the coast and tropical beauty.'
  },
  {
    number: '03',
    icon: 'moments',
    title: 'Memorable Experiences',
    description: 'Meaningful moments shaped by the simple pleasures of island life.'
  }
] as const;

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

function PrincipleIcon({ name }: { name: (typeof principles)[number]['icon'] }) {
  if (name === 'hospitality') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 37s-13-7.7-13-17a7.5 7.5 0 0 1 13-5.1A7.5 7.5 0 0 1 37 20c0 9.3-13 17-13 17Z" />
        <path d="M16 25h5l2-4 3.5 8 2-4H33" />
      </svg>
    );
  }

  if (name === 'serenity') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 29c4.5-5 9.5-5 14 0s9.5 5 14 0 7-5 9-3" />
        <path d="M7 36c4.5-5 9.5-5 14 0s9.5 5 14 0 7-5 9-3" />
        <path d="M25 22c0-7 4-12 12-15 0 8-4 13-12 15Z" />
        <path d="M25 22c-5-5-10-6-15-4 4 5 9 7 15 4Z" />
        <path d="M25 22v-9" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 7 28 19l12 5-12 4-4 13-4-13-12-4 12-5 4-12Z" />
      <path d="m37 7 1.5 4.5L43 13l-4.5 1.5L37 19l-1.5-4.5L31 13l4.5-1.5L37 7Z" />
    </svg>
  );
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
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>
          <span className={styles.heroEyebrow}>A slower pace by the sea</span>
          <h1>Discover HU&apos;U<br />BeachFront Hotel</h1>
          <p>A place where tropical beauty meets comfort, tranquility, and unforgettable moments.</p>
          <a className={styles.heroScroll} href="#our-story">
            <span aria-hidden="true" />
            Get to know us
          </a>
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
            <Link className={styles.textLink} href="/location">
              Find us on Gili Trawangan <span aria-hidden="true">↗</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.philosophy}>
        <div className={styles.sectionHeading}>
          <ScrollReveal>
            <span className={styles.eyebrow}>The HU&apos;U way</span>
            <h2>Rooted in what matters</h2>
            <p>Thoughtful hospitality, a natural sense of calm, and room to make the island your own.</p>
          </ScrollReveal>
        </div>
        <div className={styles.principleGrid}>
          {principles.map((principle) => (
            <article className={styles.principleCard} key={principle.title}>
              <div className={styles.principleTop}>
                <span className={styles.principleIcon}><PrincipleIcon name={principle.icon} /></span>
                <span className={styles.principleNumber}>{principle.number}</span>
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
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
          <h2>A Special Place in Lombok</h2>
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
