import { WhatsAppButton } from '@/components/WhatsAppButton';

const reservationEmail = 'reservation@hbfgilit.com';
const reservationSubject = encodeURIComponent("Room Reservation – HU'U Beach Front Hotel");
const reservationBody = encodeURIComponent('Hello HU\'U Beach Front Hotel,\n\nI would like to inquire about room availability and reservation rates.\n\nThank you.');
const welcomeTemplate = encodeURIComponent("Thank you for contacting HU'U Beach Front Hotel. We appreciate your interest in staying with us. Our reservation team will be happy to assist you with room availability, rates, and booking information. We look forward to welcoming you.");

export default function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-intro">
        <div className="contact-container">
          <span className="contact-eyebrow">Reservations</span>
          <h1>Contact Us</h1>
        </div>
      </section>
      <section className="contact-section">
        <div className="contact-container contact-layout">
          <aside className="contact-sidebar">
            <div className="contact-details">
              <dl className="contact-detail-list">
                <div><dt>Phone</dt><dd><a href="tel:+6281958248919">+62 819-5824-8919</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href="https://wa.me/6281958248919" target="_blank" rel="noopener noreferrer">+6281958248919</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${reservationEmail}?subject=${reservationSubject}&body=${welcomeTemplate}`}>{reservationEmail}</a></dd></div>
              </dl>
              <div className="contact-actions">
                <a className="contact-button contact-button--solid home-button--attention" href={`mailto:${reservationEmail}?subject=${reservationSubject}&body=${reservationBody}`}>Book Your Stay</a>
                <WhatsAppButton className="contact-button contact-button--outline" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
