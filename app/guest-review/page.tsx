import { PageIntro } from '@/components/PageIntro';

export default function GuestReview() {
  const hotelPlaceId = process.env.NEXT_PUBLIC_GOOGLE_HOTEL_PLACE_ID;
  const restaurantPlaceId = process.env.NEXT_PUBLIC_GOOGLE_RESTAURANT_PLACE_ID;

  return (
    <>
      <PageIntro
        eyebrow="Guest Review"
        title="Hotel and restaurant feedback"
        description="Google review integrations will appear here once the approved Place IDs and secure API configuration are available."
      />
      <section className="content-wrap">
        <div className="review-grid">
          <article className="info-card review-card">
            <span className="eyebrow">Google Hotel Reviews</span>
            <h2>Hu&apos;u Beach Front Hotel</h2>
            {hotelPlaceId ? <p>Place ID configured. Reviews must be loaded through a secure server endpoint.</p> : <p>Google Hotel Place ID not configured.</p>}
            <a className="review-source" href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">View on Google</a>
          </article>
          <article className="info-card review-card">
            <span className="eyebrow">Google Restaurant Reviews</span>
            <h2>Hu&apos;u Restaurant</h2>
            {restaurantPlaceId ? <p>Place ID configured. Reviews must be loaded through a secure server endpoint.</p> : <p>Google Restaurant Place ID not configured.</p>}
            <a className="review-source" href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">View on Google</a>
          </article>
        </div>
      </section>
    </>
  );
}
