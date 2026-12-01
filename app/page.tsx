import Image from 'next/image';
import Link from 'next/link';

const photos = {
  hero: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=90',
  welcome: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=88',
  sunrise: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=88',
  sunset: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=88',
  turtle: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1400&q=88',
  premium: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1400&q=88',
  deluxe: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=1400&q=88',
  coast: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=88'
};

function HomeImage({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="home-image" />;
}

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <HomeImage src={photos.hero} alt="Bamboo beachfront pavilion on the white sand beach of Gili Trawangan" sizes="100vw" priority />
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
      </section>

      <section id="welcome" className="home-section home-welcome">
        <div className="home-container home-split">
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Welcome to Hu&apos;u</span>
            <h2>Barefoot Island Calm Shaped by Bamboo &amp; Ocean Breeze</h2>
            <p>Nestled on the tranquil beachfront of Gili Trawangan, Hu&apos;u Beach Front Hotel is crafted from warm Indonesian wood, woven bamboo, and sunlit open spaces that invite the sea breeze indoors.</p>
            <p>Here, time slows to the rhythm of the tide—offering unhurried hospitality, direct reef access, and uninterrupted views from dawn until dusk.</p>
            <Link className="home-text-link" href="/about-us">Read Our Story <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-photo home-photo--welcome">
            <HomeImage src={photos.welcome} alt="Open-air bamboo beachfront lounge and plunge pool" sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
        </div>
      </section>

      <section className="home-section home-section--sand">
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-eyebrow home-eyebrow--muted">A Rare Island Vantage</span>
            <h2>Sunrise &amp; Sunset in the Same Place</h2>
            <p>Few places let you greet first light over the eastern horizon and watch the evening sun sink into the sea without leaving your beachfront lounger.</p>
          </div>
          <div className="home-experience-grid">
            <article className="home-experience-card">
              <div className="home-photo home-photo--experience">
                <HomeImage src={photos.sunrise} alt="Golden sunrise over calm waters and distant Mount Rinjani" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="home-card-copy">
                <span className="home-eyebrow home-eyebrow--muted">Morning Light</span>
                <h3>First Light Over the Lombok Strait</h3>
                <p>Wake to soft rose-gold skies and glassy morning tides as fishermen glide past the reef.</p>
              </div>
            </article>
            <article className="home-experience-card">
              <div className="home-photo home-photo--experience">
                <HomeImage src={photos.sunset} alt="Warm golden sunset over the ocean from the beach" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="home-card-copy">
                <span className="home-eyebrow home-eyebrow--muted">Evening Glow</span>
                <h3>Amber Dusk from the Very Same Shore</h3>
                <p>As afternoon breezes cool, gather by the water&apos;s edge to watch the sky turn deep bamboo gold.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="home-section home-turtle">
        <div className="home-container home-split home-split--reverse">
          <div className="home-photo home-photo--turtle">
            <HomeImage src={photos.turtle} alt="Green sea turtle swimming in clear turquoise water at Turtle Point" sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--light">Marine Sanctuary</span>
            <h2>Swim Beside Sea Turtles at Turtle Point</h2>
            <p>Just steps from our beachfront lies Turtle Point—one of Gili Trawangan&apos;s most cherished reef sanctuaries. Slip into calm, translucent waters straight from the sand to snorkel alongside wild green and hawksbill sea turtles.</p>
            <Link className="home-button home-button--accent" href="/location">Explore Turtle Point</Link>
          </div>
        </div>
      </section>

      <section className="home-section home-rooms">
        <div className="home-container">
          <div className="home-section-heading home-section-heading--row">
            <div>
              <span className="home-eyebrow home-eyebrow--muted">Accommodations</span>
              <h2>Our Rooms</h2>
              <p>Two thoughtful sanctuaries designed with natural bamboo, warm teakwood, and serene island proportions.</p>
            </div>
            <Link className="home-text-link" href="/rooms">Compare All Rooms <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-room-grid">
            <article className="home-room-card">
              <div className="home-photo home-photo--room">
                <HomeImage src={photos.premium} alt="Premium Room with vaulted bamboo ceiling and ocean-breeze terrace" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="home-card-copy">
                <span className="home-eyebrow home-eyebrow--muted">Oceanfront Sanctuary</span>
                <h3>Premium Room</h3>
                <p>Expansive bamboo-crafted quarters with warm wood finishes, private terrace seating, and effortless access to the beach.</p>
              </div>
              <div className="home-room-actions">
                <Link className="home-button home-button--solid" href="/rooms">View Details</Link>
                <Link className="home-button home-button--dark-outline" href="/book-now">Book Now</Link>
              </div>
            </article>
            <article className="home-room-card">
              <div className="home-photo home-photo--room">
                <HomeImage src={photos.deluxe} alt="Deluxe Room with natural wood details and tropical garden view" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="home-card-copy">
                <span className="home-eyebrow home-eyebrow--muted">Garden &amp; Breeze Retreat</span>
                <h3>Deluxe Room</h3>
                <p>Peaceful tropical hideaway framed by lush island greenery, woven rattan accents, and calm natural textures.</p>
              </div>
              <div className="home-room-actions">
                <Link className="home-button home-button--solid" href="/rooms">View Details</Link>
                <Link className="home-button home-button--dark-outline" href="/book-now">Book Now</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="home-section home-location">
        <div className="home-container home-split">
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Location Preview</span>
            <h2>Gili Trawangan, Lombok</h2>
            <p>Car-free island paths, horse-drawn cidomo carriages, and direct beachfront access just minutes from the harbor and moments from Turtle Point.</p>
            <div className="home-location-note">
              <strong>Hu&apos;u Beach Front Hotel</strong>
              <span>Gili Trawangan, North Lombok, Indonesia</span>
              <span>Fast boat from Bali &amp; Bangsal Harbor, Lombok</span>
            </div>
            <Link className="home-text-link" href="/location">View Map &amp; Directions <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-location-photo">
            <div className="home-photo home-photo--coast">
              <HomeImage src={photos.coast} alt="Coastal shoreline of Gili Trawangan with turquoise water and white sand" sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="home-location-caption"><span>Gili Trawangan Shore</span><Link href="/location">Open Map</Link></div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <span className="home-eyebrow home-eyebrow--muted">Your Island Sanctuary Awaits</span>
        <h2>Make Your Island Escape a Reality</h2>
        <p>Reserve your stay at Hu&apos;u Beach Front Hotel and experience sunrise, sunset, and Turtle Point from one serene shore.</p>
        <Link className="home-button home-button--solid" href="/book-now">Book Your Stay</Link>
      </section>
    </div>
  );
}
