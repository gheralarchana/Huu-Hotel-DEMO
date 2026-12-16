export default async function BookNow({ searchParams }: { searchParams: Promise<{ room?: string | string[] }> }) {
  await searchParams;
  const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_COM_URL;
  const bookingUrl = configuredBookingUrl || '/contact';
  const bookingIsConfigured = Boolean(configuredBookingUrl);
  const subject = encodeURIComponent("Room Reservation – HU'U Beach Front Hotel");
  const body = encodeURIComponent("Hello HU'U Beach Front Hotel,\n\nI would like to inquire about room availability and reservation rates.\n\nThank you.");
  const emailUrl = `mailto:reservation@hbfgilit.com?subject=${subject}&body=${body}`;

  return (
    <div className="booking-page">
      <section className="booking-section">
        <div className="booking-container">
          <header className="booking-header">
            <span className="booking-eyebrow">Direct Reservation Request</span>
            <h1>Book Your Stay</h1>
            <p>Begin your tropical escape at Hu&apos;u Beach Front Hotel.</p>
          </header>
          <div className="booking-options">
            <article className="booking-option">
              <span className="booking-eyebrow">Direct Reservation</span>
              <h2>Reserve by Email</h2>
              <p>Send a prefilled reservation inquiry to our reservations team.</p>
              <a className="booking-button booking-button--solid" href={emailUrl}>Email Reservation</a>
            </article>
            <article className="booking-option booking-option--featured">
              <span className="booking-eyebrow">Special Rate</span>
              <h2>Take Our Special Rate</h2>
              <p>{bookingIsConfigured ? 'View current availability and direct booking options on Booking.com.' : 'The official hotel Booking.com listing will appear here once the property URL is configured.'}</p>
              <a
                className="booking-button booking-button--special home-button--attention"
                href={bookingUrl}
                target={bookingIsConfigured ? '_blank' : undefined}
                rel={bookingIsConfigured ? 'noopener noreferrer' : undefined}
              >
                {bookingIsConfigured ? 'View Booking.com' : 'Contact the Hotel'}
              </a>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
