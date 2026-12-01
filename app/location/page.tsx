import Image from 'next/image';
import Link from 'next/link';

const photos = {
  coast: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=88',
  turtle: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1200&q=88',
  sunset: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=88'
};

function LocationPhoto({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="location-image" />;
}

export default function Location() {
  return (
    <div className="location-page">
      <section className="location-hero">
        <div className="location-container location-hero__inner">
          <div className="location-copy">
            <span className="location-eyebrow">Gili Trawangan, Lombok</span>
            <h1>Where Sunrise, Sunset, and Turtle Point Meet</h1>
            <p>Set along Gili Trawangan&apos;s shoreline, HU&apos;U is a starting point for island days shaped by ocean air, unhurried beach paths, and the rhythms of the Lombok coast.</p>
            <div className="location-address">
              <span aria-hidden="true">⌖</span>
              <div><strong>Hu&apos;u Beach Front Hotel</strong><span>Gili Trawangan, North Lombok, Indonesia</span><small>Exact street address and coordinates are being confirmed by the hotel.</small></div>
            </div>
          </div>
          <div className="location-photo location-photo--hero">
            <LocationPhoto src={photos.coast} alt="Tropical shoreline with turquoise water and pale sand" sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="location-container location-arrival">
          <div className="location-map-column">
            <h2>Island Map</h2>
            <div className="location-map" role="img" aria-label="Map preview awaiting confirmed hotel coordinates">
              <span className="location-map__marker" aria-hidden="true">⌖</span>
              <strong>Gili Trawangan</strong>
              <p>Hotel pin and GPS coordinates will be added once confirmed.</p>
              <span className="location-map__label">NORTH LOMBOK, INDONESIA</span>
            </div>
            <p className="location-map-note">The map currently indicates the island only, not the hotel&apos;s exact position.</p>
          </div>

          <div className="location-directions">
            <div className="location-section-heading">
              <span className="location-eyebrow location-eyebrow--dark">Getting Here</span>
              <h2>Directions &amp; Transfers</h2>
            </div>
            <article className="location-route">
              <span className="location-route__icon" aria-hidden="true">↗</span>
              <div><h3>From Bali by Fast Boat</h3><p>Fast boat services connect Bali with Gili Trawangan. Departure ports and schedules vary by operator and season, so confirm your sailing before you travel.</p></div>
            </article>
            <article className="location-route">
              <span className="location-route__icon" aria-hidden="true">✈</span>
              <div><h3>From Lombok Airport</h3><p>Travel overland to a harbor such as Bangsal or Teluk Nare, then continue by boat to the island. Transfer times and availability should be confirmed with your provider.</p></div>
            </article>
            <article className="location-route">
              <span className="location-route__icon" aria-hidden="true">⌁</span>
              <div><h3>Getting Around the Island</h3><p>Gili Trawangan is car-free. Bicycles and traditional cidomo horse carriages are common ways to travel; ask the hotel for the best route to the property.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="location-section location-highlights">
        <div className="location-container location-highlight-grid">
          <article className="location-highlight">
            <div className="location-photo location-photo--highlight">
              <LocationPhoto src={photos.turtle} alt="Sea turtle swimming in clear tropical water" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="location-highlight__copy">
              <span className="location-eyebrow location-eyebrow--dark">Steps from Shore</span>
              <h3>Turtle Point Sanctuary</h3>
              <p>Explore the waters around Turtle Point with care for the reef and marine life. Follow local guidance, keep a respectful distance from wildlife, and avoid touching coral or turtles.</p>
            </div>
          </article>
          <article className="location-highlight">
            <div className="location-photo location-photo--highlight">
              <LocationPhoto src={photos.sunset} alt="Soft evening light over the ocean" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="location-highlight__copy">
              <span className="location-eyebrow location-eyebrow--dark">Dual Horizon</span>
              <h3>Sunrise &amp; Sunset Vantage</h3>
              <p>Greet the morning light over the Lombok Strait, then wind down as the western sky changes color over the sea—all from the island shoreline.</p>
            </div>
          </article>
        </div>
        <div className="location-contact">
          <p>Need help planning your arrival? Contact the hotel for confirmed directions and transfer information.</p>
          <Link className="location-button" href="/contact">Contact the Hotel</Link>
        </div>
      </section>
    </div>
  );
}
