import Image from 'next/image';
import { siteAssets } from '@/lib/site-assets';

const facilities = [
  ['Swimming Pool', '🏊', 'Cool off and unwind beside the tropical pool.', siteAssets.facilities.pool, 'Swimming pool at the hotel', 'center 65%'],
  ['Beachfront Sun Loungers', '🏖️', 'Relax beside the shore throughout the day.', siteAssets.facilities.loungers, 'Beachfront lounge chairs'],
  ['High-Speed Wi-Fi', '📶', 'Stay connected throughout your island stay.', siteAssets.facilities.wifi, 'Wi-Fi connectivity area'],
  ['Restaurant', '🍽️', 'Enjoy relaxed dining with fresh flavors.', siteAssets.facilities.restaurant, 'Hotel restaurant'],
  ['Island Bike Rental', '🚲', 'Explore Gili Trawangan by bicycle.', siteAssets.facilities.bike, 'Island bicycle rental'],
  ['Excursion Service', '🧭', 'Plan island excursions and local activities.', siteAssets.facilities.excursion, 'Island excursion destination'],
  ['Restaurant Room Service', '🛎️', 'Available from 7:30 AM until restaurant closing.', siteAssets.facilities.roomService, 'Room service dining'],
  ['Laundry Service', '🧺', 'Ask the hotel team about laundry availability.', siteAssets.facilities.laundry, 'Laundry service area']
] as const;

export default function Facilities() {
  return (
    <>
      <section className="facilities-hero">
        <Image src={siteAssets.facilities.hero} alt="Hotel swimming pool and tropical facility area" fill priority sizes="100vw" className="facilities-hero__image" />
        <div className="facilities-hero__inner">
          <span className="eyebrow facilities-hero__eyebrow">Hotel Facilities</span>
          <h1>Everything for a relaxed island stay.</h1>
          <p>Explore the pool, dining, transport, and guest services available at Hu&apos;u Beach Front Hotel.</p>
        </div>
      </section>
      <section id="facilities" className="content-wrap">
        <h2>Our Facilities</h2>
        <p className="max-w-2xl">Thoughtfully arranged amenities for a comfortable Gili Trawangan stay.</p>
        <div className="facilities-grid">
          {facilities.map(([title, icon, description, image, alt, objectPosition]) => (
            <article className="info-card overflow-hidden !p-0" key={title}>
              <div className="relative aspect-[4/3]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  style={title === 'Restaurant Room Service'
                    ? { filter: 'contrast(1.1) brightness(.9)' }
                    : objectPosition
                      ? { objectPosition }
                      : undefined}
                />
              </div>
              <div className="p-5"><div className="facility-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
