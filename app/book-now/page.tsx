import { BookingForm } from '@/components/BookingForm';

export default async function BookNow({ searchParams }: { searchParams: Promise<{ room?: string | string[] }> }) {
  const params = await searchParams;
  const roomType = params.room === 'superior' || params.room === 'deluxe'
    ? params.room
    : params.room === 'premium'
      ? 'superior'
      : 'all';

  return (
    <div className="booking-page">
      <section className="booking-section">
        <div className="booking-container">
          <header className="booking-header">
            <span className="booking-eyebrow">Direct Reservation Request</span>
            <h1>Book Your Stay</h1>
            <p>Begin your tropical escape at Hu&apos;u Beach Front Hotel.</p>
          </header>
          <BookingForm initialRoomType={roomType} />
        </div>
      </section>
    </div>
  );
}
