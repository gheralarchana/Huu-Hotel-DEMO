import Image from 'next/image';
import Link from 'next/link';
import MenuTabs from './MenuTabs';
import styles from './restaurant.module.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=90',
  dining: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=88',
  shore: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=88',
  pavilion: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=88',
  sunset: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=88',
  dinner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=88'
};

const moments = [
  {
    title: 'Beachfront dining',
    description: 'Settle in by the shore and enjoy the ocean breeze with every meal.',
    image: photos.shore,
    alt: 'Turquoise ocean and soft white sand along a tropical shoreline'
  },
  {
    title: 'A tropical setting',
    description: 'Relax in an open, welcoming space inspired by island living.',
    image: photos.pavilion,
    alt: 'Warmly lit open-air restaurant with natural textures'
  },
  {
    title: 'Golden-hour gatherings',
    description: 'Make time for long conversations as the sky changes over the sea.',
    image: photos.sunset,
    alt: 'Golden evening light falling across the ocean'
  }
];

const gallery = [
  { title: 'Fresh island flavours', image: photos.dining, alt: 'A colourful selection of freshly prepared dishes' },
  { title: 'Made for sharing', image: photos.dinner, alt: 'A thoughtfully arranged dinner table' }
];

export default function Dining() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Image src={photos.hero} alt="The tropical shoreline at Gili Trawangan" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Beachfront dining</span>
            <h1>Dining by the ocean</h1>
            <p>Island flavours, warm hospitality, and unhurried moments beside the sea.</p>
          </div>
          <div className={styles.actions}>
            <a className="home-button home-button--accent" href="#menu">Explore the menu</a>
            <a className="home-button home-button--outline" href="#reserve">Reserve a table</a>
          </div>
        </div>
      </section>

      <section className={styles.intro}>
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div className={styles.introPhoto}>
            <Image src={photos.dining} alt="Island-inspired food served in a relaxed dining setting" fill sizes="(max-width: 900px) 100vw, 55vw" className={styles.coverImage} />
          </div>
          <div className={styles.introCopy}>
            <span className={styles.eyebrowMuted}>Hu&apos;u Kitchen &amp; Shore</span>
            <h2>A taste of island living</h2>
            <span className={styles.rule} />
            <p>Slow down over good food, refreshing drinks, and the easy rhythm of Gili Trawangan. Our beachfront setting brings the beauty of the island to the table.</p>
          </div>
        </div>
      </section>

      <section className={styles.moments}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowMuted}>The atmosphere</span>
            <h2>Made for unhurried island gatherings</h2>
          </div>
          <div className={styles.momentGrid}>
            {moments.map(moment => (
              <article className={styles.momentCard} key={moment.title}>
                <div className={styles.momentPhoto}>
                  <Image src={moment.image} alt={moment.alt} fill sizes="(max-width: 900px) 100vw, 33vw" className={styles.coverImage} />
                </div>
                <div className={styles.momentCopy}>
                  <h3>{moment.title}</h3>
                  <p>{moment.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowMuted}>A little inspiration</span>
            <h2>Made to be savoured</h2>
          </div>
          <div className={styles.galleryGrid}>
            {gallery.map(item => (
              <figure className={styles.galleryItem} key={item.title}>
                <div className={styles.galleryPhoto}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" className={styles.coverImage} />
                </div>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className={styles.menuSection}>
        <div className={`${styles.container} ${styles.menuInner}`}>
          <div className={styles.menuHeading}>
            <span className={styles.eyebrowMuted}>Seasonal offerings</span>
            <h2>A preview of our menu</h2>
            <p>Explore a few ideas from the kitchen and bar. Final dishes, ingredients, and availability are subject to confirmation.</p>
          </div>
          <MenuTabs />
          <p className={styles.menuNote}>For the latest menu and today&apos;s selections, please get in touch with our team.</p>
        </div>
      </section>

      <section className={styles.feature}>
        <Image src={photos.dinner} alt="A table set for a relaxed dinner" fill sizes="100vw" className={styles.featureImage} />
        <div className={styles.featureShade} />
        <div className={`${styles.container} ${styles.featureContent}`}>
          <span className={styles.eyebrow}>From morning to sunset</span>
          <h2>Where every moment feels special</h2>
          <p>Come together over a leisurely breakfast or linger into the evening by the water.</p>
          <a className="home-button home-button--outline" href="#reserve">Plan a visit</a>
        </div>
      </section>

      <section id="reserve" className={styles.reservation}>
        <span className={styles.eyebrowMuted}>Your table by the ocean</span>
        <h2>We look forward to welcoming you</h2>
        <p>For reservations, menu details, or any questions, our team would be happy to help.</p>
        <Link className="home-button home-button--solid" href="/contact">Contact us</Link>
      </section>
    </div>
  );
}
