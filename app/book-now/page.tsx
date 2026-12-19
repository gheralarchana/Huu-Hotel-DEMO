export default function BookNow() {
  const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_COM_URL?.trim();
  const bookingUrl = configuredBookingUrl || '/contact';
  const bookingIsConfigured = Boolean(configuredBookingUrl);
  const subject = encodeURIComponent("Hotel Reservation Inquiry – HU'U BeachFront Hotel");
  const body = encodeURIComponent(
    "Hello HU'U BeachFront Hotel Reservations Team,\n\nI would like to inquire about a reservation. Please find my details below:\n\nGuest name:\nCheck-in date:\nCheck-out date:\nNumber of guests:\nRoom preference (Premium / Deluxe):\nSpecial requests:\n\nThank you."
  );
  const emailUrl = `mailto:reservation@hbfgilit.com?subject=${subject}&body=${body}`;

  return (
    <div className="booking-page">
      <main className="booking-section">
        <div className="booking-container">
          <header className="booking-header">
            <span className="booking-eyebrow">Your Island Escape</span>
            <h1>Book Your Stay</h1>
            <p>We look forward to welcoming you to HU&apos;U BeachFront Hotel.</p>
          </header>
          <aside className="booking-special-banner">
            <span className="booking-special-banner__label">A little more island for your stay</span>
            <h2>Take our special rate</h2>
            <p>Book through our Booking.com property page to explore the hotel&apos;s booking options.</p>
          </aside>
          <div className="booking-options">
            <article className="booking-option" aria-labelledby="booking-email-heading">
              <span className="booking-eyebrow">Personal assistance</span>
              <h2 id="booking-email-heading">Reserve by Email</h2>
              <p>Send a reservation inquiry directly to our team. Your email will include a template for your stay details.</p>
              <a className="booking-button booking-button--solid" href={emailUrl}>Email Reservation</a>
            </article>
            <article className="booking-option booking-option--featured" aria-labelledby="booking-platform-heading">
              <span className="booking-eyebrow">Book online</span>
              <h2 id="booking-platform-heading">Book via Booking.com</h2>
              <p>
                {bookingIsConfigured
                  ? 'Continue to our Booking.com property page to review its booking options.'
                  : 'Online booking will be available here once the hotel property URL is configured.'}
              </p>
              <a
                className="booking-button booking-button--special home-button--attention"
                href={bookingUrl}
                target={bookingIsConfigured ? '_blank' : undefined}
                rel={bookingIsConfigured ? 'noopener noreferrer' : undefined}
              >
                {bookingIsConfigured ? 'Continue to Booking.com' : 'Contact the Hotel'}
              </a>
            </article>
          </div>
          <p className="booking-support">
            Need help planning your stay? <a href="/contact">Contact the hotel</a> and our team will be happy to assist.
          </p>
        </div>
      </main>
    </div>
  );
}
