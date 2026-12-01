'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="contact-page">
      <section className="contact-intro">
        <div className="contact-container">
          <span className="contact-eyebrow">Warm Island Hospitality</span>
          <h1>Contact Us</h1>
          <p>Whether you are planning a boat transfer, asking about Turtle Point, or arranging a special stay, we are happy to help.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container contact-layout">
          <aside className="contact-sidebar">
            <div className="contact-details">
              <div>
                <span className="contact-eyebrow">Direct Channels</span>
                <h2>Hu&apos;u Beach Front Hotel</h2>
              </div>
              <dl className="contact-detail-list">
                <div>
                  <dt><span aria-hidden="true">⌖</span> Location</dt>
                  <dd>Gili Trawangan, Lombok, Indonesia</dd>
                </div>
                <div>
                  <dt><span aria-hidden="true">☎</span> Phone &amp; WhatsApp</dt>
                  <dd>Contact details will be published once officially confirmed.</dd>
                </div>
                <div>
                  <dt><span aria-hidden="true">✉</span> Email</dt>
                  <dd>Reservation email will be published once officially confirmed.</dd>
                </div>
              </dl>
              <div className="contact-actions">
                <Link className="contact-button contact-button--solid" href="/book-now">Book Your Stay</Link>
                <Link className="contact-button contact-button--outline" href="/location">View Location</Link>
              </div>
            </div>

            <div className="contact-map">
              <span className="contact-map__pin" aria-hidden="true">⌖</span>
              <strong>Gili Trawangan</strong>
              <p>Exact hotel pin and street address are awaiting confirmation.</p>
              <Link href="/location">Explore island directions <span aria-hidden="true">→</span></Link>
            </div>
          </aside>

          <div className="contact-form-column">
            {sent ? (
              <div className="contact-confirmation" role="status" aria-live="polite">
                <span aria-hidden="true">✓</span>
                <h2>Inquiry recorded</h2>
                <p>This demo has not sent your message to the hotel. A contact service will need to be connected before inquiries can be delivered.</p>
                <button className="contact-button contact-button--outline" type="button" onClick={() => setSent(false)}>Send another inquiry</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div>
                  <span className="contact-eyebrow">Write to Us</span>
                  <h2>Send an Inquiry</h2>
                </div>
                <div className="contact-form__row">
                  <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
                  <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@domain.com" /></label>
                </div>
                <label>Subject<input name="subject" required placeholder="Room inquiry, island transfer, or general question" /></label>
                <label>Message<textarea name="message" rows={5} required placeholder="How can we help plan your stay?" /></label>
                <button className="contact-button contact-button--solid contact-form__submit" type="submit">Send Inquiry</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
