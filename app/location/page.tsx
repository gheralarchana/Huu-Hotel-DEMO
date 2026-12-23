import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './location.module.css';

const hotelAddress =
  "HU'U Beach Front Hotel, Jl. Pantai Gili Trawangan, Gili Trawangan, West Nusa Tenggara 83352, Indonesia";

const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(hotelAddress)}&output=embed`;

const photos = {
  coast: '/images/main_slider1.jpg',
  turtle: '/images/excursionservice.jpg',
  sunset: '/images/sunriseandsunsets.jpg'
};

function getDirectionsUrl(destination: string) {
  const params = new URLSearchParams({ api: '1', destination });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function DirectionsLink({
  destination,
  className,
  children = 'Get Directions'
}: {
  destination: string;
  className: string;
  children?: string;
}) {
  return (
    <a
      className={className}
      href={getDirectionsUrl(destination)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function LocationPhoto({
  src,
  alt,
  sizes,
  loading
}: {
  src: string;
  alt: string;
  sizes: string;
  loading?: 'eager' | 'lazy';
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      className={styles.locationImage}
    />
  );
}

export default function Location() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Gili Trawangan, Lombok</span>
            <h1>Where Sunrise, Sunset, and Turtle Point Meet</h1>
            <p>
              Set along Gili Trawangan&apos;s shoreline, HU&apos;U is a starting point for island
              days shaped by ocean air, unhurried beach paths, and the rhythms of the Lombok coast.
            </p>
            <address className={styles.heroAddress}>
              <span aria-hidden="true">⌖</span>
              <div>
                <strong>HU&apos;U Beach Front Hotel</strong>
                <span>Gili Trawangan, North Lombok, Indonesia</span>
              </div>
            </address>
            <DirectionsLink
              className={styles.heroLink}
              destination={hotelAddress}
            >
              Open in Google Maps
            </DirectionsLink>
          </div>
          <div className={`${styles.locationPhoto} ${styles.heroPhoto}`}>
            <LocationPhoto
              src={photos.coast}
              alt="Aerial view of a beachfront venue beside clear water on Gili Trawangan"
              sizes="(max-width: 900px) 100vw, 58vw"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.overview}`}>
        <div className={`${styles.container} ${styles.overviewGrid}`}>
          <ScrollReveal className={styles.overviewCopy}>
            <span className={styles.eyebrow}>Location overview</span>
            <h2>Stay close to the coast and the island’s best-loved moments.</h2>
            <p>
              HU&apos;U Beach Front Hotel is on Gili Trawangan, with the shoreline right outside and
              island paths connecting you to local cafés, reef spots, and the harbor. Because the
              island is car-free, the final part of your journey is by boat, followed by a walk,
              bicycle, or cidomo.
            </p>
            <address className={styles.address}>
              <span className={styles.addressLabel}>Find us</span>
              <strong>HU&apos;U Beach Front Hotel</strong>
              <span>Jl. Pantai Gili Trawangan, Gili Trawangan</span>
              <span>North Lombok, West Nusa Tenggara 83352, Indonesia</span>
            </address>
            <DirectionsLink className={styles.textLink} destination={hotelAddress}>
              Open in Google Maps
            </DirectionsLink>
          </ScrollReveal>

          <ScrollReveal className={styles.mapCard}>
            <div className={styles.mapFrame}>
              <iframe
                title="Google Maps location for HU'U Beach Front Hotel on Gili Trawangan"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className={styles.mapCaption}>
              <span>On the shore of Gili Trawangan</span>
              <DirectionsLink className={styles.mapLink} destination={hotelAddress}>
                Get Directions
              </DirectionsLink>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="getting-here" className={`${styles.section} ${styles.directionsSection}`}>
        <div className={`${styles.container} ${styles.arrival}`}>
          <div className={styles.directionsIntro}>
            <span className={`${styles.eyebrow} ${styles.eyebrowDark}`}>Getting Here</span>
            <h2>Directions &amp; Transfers</h2>
            <p>
              Reaching Gili Trawangan involves a mainland journey and a boat crossing. Confirm
              current departure points, schedules, and transfer arrangements with your provider
              before you travel.
            </p>
            <DirectionsLink className={styles.textLink} destination={hotelAddress}>
              Plan your route
            </DirectionsLink>
          </div>

          <div className={styles.routeList}>
            <article className={styles.route}>
              <span className={styles.routeIcon} aria-hidden="true">↗</span>
              <div>
                <h3>From Bali by Fast Boat</h3>
                <p>
                  Fast boat services connect Bali with Gili Trawangan. Departure ports and
                  schedules vary by operator and season, so confirm your sailing before you travel.
                </p>
              </div>
            </article>
            <article className={styles.route}>
              <span className={styles.routeIcon} aria-hidden="true">✈</span>
              <div>
                <h3>From Lombok Airport</h3>
                <p>
                  Travel overland to a harbor such as Bangsal or Teluk Nare, then continue by boat
                  to the island. Transfer times and availability should be confirmed with your
                  provider.
                </p>
              </div>
            </article>
            <article className={styles.route}>
              <span className={styles.routeIcon} aria-hidden="true">⌁</span>
              <div>
                <h3>Getting Around the Island</h3>
                <p>
                  Gili Trawangan is car-free. Bicycles and traditional cidomo horse carriages are
                  common ways to travel; ask the hotel for the best route to the property.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

    </div>
  );
}
