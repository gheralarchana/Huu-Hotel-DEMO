import Image from 'next/image';
import Link from 'next/link';
import { siteAssets } from '@/lib/site-assets';

const photos = {
  philosophy: siteAssets.about.philosophy,
  history: siteAssets.about.history,
  development: siteAssets.about.development,
  identity: siteAssets.about.identity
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
            <span className="home-eyebrow home-eyebrow--muted">Hotel Philosophy</span>
            <h1>Our Story, Shaped by Island Life</h1>
          </div>
          <p>An elegant editorial introduction to the spirit of Hu&apos;u Beach Front Hotel. Final philosophy and history copy is ready to be replaced with the hotel’s approved story.</p>
        </div>
      </section>

      <section className="home-section about-story">
        <div className="home-container home-split home-split--reverse">
          <div className="home-photo about-photo--story">
            <AboutPhoto src={"/images/huubar.jpg"} alt="Placeholder photograph for the hotel philosophy" sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Hotel Philosophy</span>
            <h2>Comfort With a Sense of Place</h2>
            <p>Placeholder: describe the hotel’s guiding philosophy, its relationship with Gili Trawangan, and the thoughtful experience offered to guests.</p>
          </div>
        </div>
      </section>

      <section className="home-section about-horizons">
        <div className="home-container home-split">
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Hotel History</span>
            <h2>Our Island Chapter</h2>
            <p>Placeholder: provide the hotel’s founding story, key milestones, and connection to Gili Trawangan in the final approved copy.</p>
            <Link className="home-text-link" href="/location">Explore Our Location <span aria-hidden="true">→</span></Link>
          </div>
          <div className="about-horizon-grid">
            <div className="home-photo"><AboutPhoto src={photos.history} alt="Placeholder photograph for hotel history" sizes="(max-width: 600px) 50vw, 29vw" /></div>
            <div className="home-photo"><AboutPhoto src={photos.development} alt="Placeholder photograph for construction and development" sizes="(max-width: 600px) 50vw, 29vw" /></div>
          </div>
        </div>
      </section>

      <section className="home-section about-turtle">
        <div className="home-container home-split home-split--even">
          <div className="home-photo about-photo--turtle">
            <AboutPhoto src={photos.identity} alt="Placeholder photograph for hotel identity and hospitality" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="home-copy">
            <span className="home-eyebrow home-eyebrow--muted">Construction &amp; Hospitality Concept</span>
            <h2>Built for Warm, Unhurried Stays</h2>
            <p>Placeholder: describe construction and development, material choices, architectural identity, service philosophy, and the concept that distinguishes the hotel.</p>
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
