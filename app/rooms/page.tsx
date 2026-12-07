import Image from 'next/image';
import Link from 'next/link';
import { CalendarIcon } from '@/components/ActionIcons';
import { WhatsAppButton } from '@/components/WhatsAppButton';

type Room = {
  id: string;
  category: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  amenities: readonly string[];
};

const rooms: Room[] = [
  {
    id: 'superior',
    category: ' ',
    name: 'Superior Room',
    image: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=1600&q=88',
    imageAlt: 'Tropical room framed by a lush garden',
    description: 'Our signature beachfront sanctuary pairs handcrafted timber details with natural wood furnishings and an airy private terrace for unhurried island mornings.',
    amenities: ['Private terrace', 'Air conditioning', 'En-suite shower', 'Wi-Fi access', 'Tea & coffee', 'Daily housekeeping']
  },
  {
    id: 'deluxe',
    category: ' ',
    name: 'Deluxe Room',
    image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=88',
    imageAlt: 'Airy tropical room with natural wood details',
    description: 'A tranquil tropical hideaway surrounded by palms and warm natural textures—crafted for restful nights after days spent swimming at Turtle Point.',
    amenities: ['Garden seating', 'Air conditioning', 'En-suite shower', 'Wi-Fi access', 'Tea & coffee', 'Daily housekeeping']
  }
];

function RoomCard({ room, reverse = false }: { room: Room; reverse?: boolean }) {
  return (
    <article id={`${room.id}-room`} className={`room-card ${reverse ? 'room-card--reverse' : ''}`}>
      <div className="room-card__photo">
        <Image src={room.image} alt={room.imageAlt} fill sizes="(max-width: 900px) 100vw, 58vw" className="room-card__image" />
      </div>
      <div className="room-card__content">
        <div>
          <span className="room-eyebrow">{room.category}</span>
          <h2>{room.name}</h2>
          <p className="room-card__description">{room.description}</p>
        </div>
        <dl className="room-specs">
          <div><dt>Room size</dt><dd>Available on request</dd></div>
          <div><dt>Bed type</dt><dd>Please inquire</dd></div>
        </dl>
        <div className="room-amenities">
          <div className="room-amenities__heading">
            <h3>Concept amenities</h3>
            <p>Final inclusions are subject to confirmation by the hotel.</p>
          </div>
          <ul>
            {room.amenities.map(amenity => <li key={amenity}><span aria-hidden="true">✓</span>{amenity}</li>)}
          </ul>
        </div>
        <div className="room-card__actions">
          <div className="booking-action-group">
            <Link className="room-button room-button--solid" href={`/book-now?room=${room.id}`}><CalendarIcon />Book Now</Link>
            <WhatsAppButton className="room-button room-button--whatsapp" />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Rooms() {
  return (
    <div className="rooms-page">
      <section className="rooms-intro">
        <div className="rooms-container">
          <span className="room-eyebrow">Island Sanctuaries</span>
          <h1>Our Rooms</h1>
          <p>Choose between two serene room categories, each shaped by natural materials, warm island details, and the unhurried rhythm of Gili Trawangan.</p>
        </div>
      </section>

      <section className="rooms-list" aria-label="Room categories">
        <div className="rooms-container rooms-list__inner">
          <RoomCard room={rooms[0]} />
          <RoomCard room={rooms[1]} reverse />
        </div>
      </section>
    </div>
  );
}
