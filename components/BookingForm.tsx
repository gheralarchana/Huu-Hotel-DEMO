'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

type RoomType = 'all' | 'superior' | 'deluxe';

export function BookingForm({ initialRoomType = 'all' }: { initialRoomType?: RoomType }) {
  const [submitted, setSubmitted] = useState(false);
  const [dateError, setDateError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const checkIn = String(formData.get('checkin') ?? '');
    const checkOut = String(formData.get('checkout') ?? '');

    if (checkOut <= checkIn) {
      setDateError('Check-out date must be after the check-in date.');
      return;
    }

    setDateError('');
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="booking-success" role="status" aria-live="polite">
        <span aria-hidden="true">✓</span>
        <h2>Reservation Request Ready</h2>
        <p>This demo has not sent your details to the hotel and does not confirm availability. Please contact the hotel to arrange your stay.</p>
        <div className="booking-success__actions">
          <Link className="booking-button booking-button--outline" href="/contact">Contact the Hotel</Link>
          <button className="booking-button booking-button--outline" type="button" onClick={() => setSubmitted(false)}>Make Another Request</button>
        </div>
      </section>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="booking-fields booking-fields--dates">
        <label>Check-in Date<input type="date" name="checkin" required /></label>
        <label>Check-out Date<input type="date" name="checkout" required /></label>
      </div>

      <div className="booking-fields booking-fields--preferences">
        <label>Guests
          <select name="guests" defaultValue="2">
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
          </select>
        </label>
        <label>Rooms
          <select name="rooms" defaultValue="1">
            <option value="1">1 Room</option>
            <option value="2">2 Rooms</option>
            <option value="3">3 Rooms</option>
          </select>
        </label>
        <label>Room Type
          <select name="roomType" defaultValue={initialRoomType}>
            <option value="all">All Accommodations</option>
            <option value="superior">Superior Room</option>
            <option value="deluxe">Deluxe Room</option>
          </select>
        </label>
      </div>

      <div className="booking-fields__guest">
        <label>Full Name<input type="text" name="fullName" autoComplete="name" required placeholder="Enter your full name" /></label>
        <div className="booking-fields booking-fields--dates">
          <label>Email Address<input type="email" name="email" autoComplete="email" required placeholder="you@domain.com" /></label>
          <label>Phone / WhatsApp<input type="tel" name="phone" autoComplete="tel" required placeholder="Your contact number" /></label>
        </div>
        <label>Special Requests<textarea name="requests" rows={3} placeholder="Arrival boat time, dietary notes, or room preferences..." /></label>
      </div>

      {dateError && <p className="booking-error" role="alert">{dateError}</p>}
      <div className="booking-submit">
        <button className="booking-button booking-button--solid" type="submit">Submit Reservation Request</button>
        <p>Submitting this demo form does not create a reservation. Availability, rates, and final details must be confirmed by the hotel.</p>
      </div>
    </form>
  );
}
