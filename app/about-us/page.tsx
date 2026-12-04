import Image from 'next/image';
import Link from 'next/link';

const photos = {
  story: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=88',
  sunrise: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=88',
  sunset: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=88',
  turtle: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1400&q=88'
};

function AboutPhoto({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="home-image" />;
}

export default function AboutUs() {
  return (
    <div className="about-page">
      <section className="about-intro">
        <div className="home-container about-intro__inner">
          <div>
            <span className="home-eyebrow home-eyebrow--muted">Our Story &amp; Philosophy</span>
            <h1>Rooted in Bamboo, Warm Wood, and Island Hospitality</h1>
          </div>
          <p>Hu&apos;u Beach Front Hotel was created for travelers who seek stillness over spectacle—where Indonesian craftsmanship meets the gentle rhythm of Gili Trawangan.</p>
        </div>
      </section>

      <section className="home-section about-story">
        <div className="home-container home-split home-split--reverse">
          <div className="home-photo about-photo--story">
            <AboutPhoto src={"/images/images3.jpg"} alt="Warm, open tropical hotel architecture surrounded by natural materials" sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">The Story</span>
            <h2>Crafted with the Island, Not Over It</h2>
            <p>Every beam of bamboo and plank of reclaimed wood at Hu&apos;u celebrates local Lombok artistry. Rather than sealing guests away from the tropics, our spaces open naturally to salt air, dappled palm shade, and the sound of breaking waves.</p>
            <p>Our team welcomes every guest like a returning friend—with quiet attentiveness, local island guidance, and unhurried mornings by the shore.</p>
          </div>
        </div>
      </section>

      <section className="home-section about-horizons">
        <div className="home-container home-split">
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">One Shoreline, Two Horizons</span>
            <h2>Sunrise and Sunset in the Same Place</h2>
            <p>Positioned on a rare curve of Gili Trawangan&apos;s coastline, Hu&apos;u offers an unbroken panorama: the sun rises over the Lombok Strait in the morning and dips toward the western sea at dusk, both visible from the same stretch of sand.</p>
            <Link className="home-text-link" href="/location">Explore Our Location <span aria-hidden="true">→</span></Link>
          </div>
          <div className="about-horizon-grid">
            <div className="home-photo">
              <AboutPhoto src={photos.sunrise} alt="Morning light over the ocean" sizes="(max-width: 600px) 50vw, 29vw" />
            </div>
            <div className="home-photo">
              <AboutPhoto src={photos.sunset} alt="Evening light over the ocean" sizes="(max-width: 600px) 50vw, 29vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-section about-turtle">
        <div className="home-container home-split home-split--even">
          <div className="home-photo about-photo--turtle">
            <AboutPhoto src={photos.turtle} alt="Sea turtle swimming in clear tropical water" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Marine Life &amp; Stewardship</span>
            <h2>Living Alongside Turtle Point</h2>
            <p>Our shoreline opens directly onto Turtle Point, a natural haven for green sea turtles. We encourage gentle, respectful reef exploration so the coral gardens and marine life can continue to thrive.</p>
            <div className="about-actions">
              <Link className="home-button home-button--solid" href="/rooms">Explore Rooms</Link>
              <Link className="home-button home-button--dark-outline" href="/book-now">Book Your Stay</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
