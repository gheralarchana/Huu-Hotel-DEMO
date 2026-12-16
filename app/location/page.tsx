import Image from 'next/image';
import { siteAssets } from '@/lib/site-assets';

export default function Location() {
  return (
    <main className="location-map-page">
      <figure className="location-map-only" aria-label="Island map placeholder for Hu'u Beach Front Hotel">
        <Image src={siteAssets.map} alt="Placeholder island map location image" fill priority sizes="100vw" className="location-map-only__image" />
      </figure>
    </main>
  );
}
