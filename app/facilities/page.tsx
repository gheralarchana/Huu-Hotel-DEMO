import Image from 'next/image';

const diningImage = 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1600&q=88';
const poolImage = 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=88';
const highlights = [
  {
    title: 'Beachfront dining',
    description: 'Taste the island in a relaxed setting close to the shore.',
    image: '/images/images3.jpg',
    alt: 'Open-air beachfront restaurant on Gili Trawangan'
  },
  {
    title: 'Daily fresh catch',
    description: 'Local seafood and coastal ingredients when available.',
    image: '/images/food_banner.jpg',
    alt: 'Freshly grilled prawns served with island sides'
  },
  {
    title: 'Sunset vistas',
    description: 'Slow evenings with expansive ocean views.',
    image: '/images/cocktail.jpg',
    alt: 'Sunset over the ocean near Gili Trawangan'
  },
  {
    title: 'High-speed Wi-Fi',
    description: 'Stay connected throughout your island stay with high-speed Wi-Fi.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=88',
    alt: 'Laptop on a desk for staying connected during a hotel stay'
  }
];

export default function Facilities() {
  return <>
    <section className="facilities-hero">
      <Image src="/images/hero5.jpg" alt="Hotel bungalow and poolside lounge at dusk" fill priority sizes="100vw" className="facilities-hero__image" />
      <div className="facilities-hero__shade" />
      <div className="facilities-hero__inner">
        <span className="eyebrow facilities-hero__eyebrow">Restaurant &amp; Pool</span>
        <h1>Relax, dine, and enjoy your island stay.</h1>
        <p>Discover the two highlights of your stay at HU&apos;U: a refreshing pool and relaxed beachfront dining.</p>
      </div>
    </section>
    <section className="content-wrap">
      <div className="contact-grid items-center">
        <div>
          <span className="eyebrow">The Shoreline Culinary Sanctuary</span>
          <h2>Al fresco dining under island skies.</h2>
          <p>Authentic Indonesian flavors meet Mediterranean coastal dining in a relaxed beachfront setting. Final menus, opening hours, and booking details will be confirmed by the hotel.</p>
          <div className="info-card mt-6 !p-5"><h3 className="!m-0 !mb-2 !text-lg">Signature dining</h3><p className="!m-0 !text-[13px] !leading-relaxed">Daily fresh catch, island breakfast, sunset aperitivo, and romantic beachfront dining are presented as concept highlights.</p></div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src={"/images/breakfast.jpg"} alt="Elegant beachfront dining table with tropical cuisine" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {highlights.map(highlight => (
          <article className="info-card overflow-hidden !p-0" key={highlight.title}>
            <div className="relative aspect-[16/9]">
              <Image src={highlight.image} alt={highlight.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="!m-0 !mb-2 !text-lg">{highlight.title}</h3>
              <p className="!m-0 !text-[13px] !leading-relaxed">{highlight.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section id="facilities" className="content-wrap bg-surface-low max-w-none">
      <div className="mx-auto max-w-7xl"><h2>Our facilities</h2><p className="max-w-2xl">Enjoy a refreshing swim or savor a meal by the shore.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
          <article className="info-card overflow-hidden p-0"><div className="relative aspect-[4/3]"><Image src={"/images/main_slider5.jpg"} alt="Tropical infinity pool overlooking the ocean" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" /></div><div className="p-7"><h3>Swimming pool</h3><p>Cool off and unwind by the pool during your island stay.</p></div></article>
          <article className="info-card overflow-hidden p-0"><div className="relative aspect-[4/3]"><Image src={"/images/restofaci.jpg"} alt="Restaurant dining table set for a meal" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" /></div><div className="p-7"><h3>Restaurant</h3><p>Enjoy relaxed dining with fresh flavors in a beachfront setting.</p></div></article>
          <article className="info-card overflow-hidden p-0"><div className="relative aspect-[4/3]"><Image src={"/images/main_slider6.jpg"} alt="Warmly lit spa treatment room with natural stone finishes" fill sizes="(max-width: 900px) 100vw, 33vw" className="object-cover" /></div><div className="p-7"><h3>Oceanfront wellness</h3><p>Placeholder for confirmed spa and wellness treatments.</p></div></article>
        </div>
      </div>
    </section>
  </>;
}
