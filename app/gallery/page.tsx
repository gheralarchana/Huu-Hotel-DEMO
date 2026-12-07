import Image from 'next/image';
import { PageIntro } from '@/components/PageIntro';

const images = [
  ['Hotel bungalow and poolside lounge at dusk', '/images/hero5.jpg'],
  ['Breakfast plate served at the hotel restaurant', '/images/breakfast.jpg'],
  ['Open-air beachfront restaurant on Gili Trawangan', '/images/images3.jpg'],
  ['Freshly grilled prawns served with island sides', '/images/food_banner.jpg'],
  ['Tropical cocktail by the ocean', '/images/cocktail.jpg'],
  ['Hotel pool beside tropical bungalows', '/images/main_slider5.jpg'],
  ['Restaurant dining area at the hotel', '/images/restofaci.jpg'],
  ['Warmly lit spa treatment room with natural stone finishes', '/images/main_slider6.jpg']
] as const;

export default function Gallery() {
  return (
    <>
      <PageIntro
        eyebrow="Moments in Paradise"
        title="The island, in its own light."
        description="A visual preview of the beachfront atmosphere, architecture, dining, facilities, and slow moments expressed in the HU'U design concept."
      />
      <section className="content-wrap">
        <div className="photo-grid">
          {images.map(([alt, src], index) => (
            <div className={index === 0 ? 'photo-lead relative' : 'relative'} key={alt}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes={index === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw'}
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <p className="notice mt-6">Image credits and final gallery captions are placeholders pending confirmation of the approved media library.</p>
      </section>
    </>
  );
}
