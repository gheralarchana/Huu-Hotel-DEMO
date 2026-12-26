import Image from 'next/image';
import Link from 'next/link';
import { CalendarIcon } from '@/components/ActionIcons';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { siteAssets } from '@/lib/site-assets';

type Room = {
  id: string;
  category: string;
  name: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  description: string;
  amenities: readonly string[];
};

const rooms: Room[] = [
  {
    id: 'superior',
    category: ' ',
    name: 'Superior Room',
    image: siteAssets.rooms.superiorListingPrimary,
    secondaryImage: siteAssets.rooms.superiorListingSecondary,
    imageAlt: 'Superior room with natural-wood furnishings and balcony',
    description: 'Our signature beachfront sanctuary pairs handcrafted timber details with natural wood furnishings and an airy private terrace for unhurried island mornings.',
    amenities: ['Free Wi-Fi', 'Family Rooms', 'Non-Smoking Rooms', 'Electric Kettle', 'Tea/Coffee', 'Brown/White Sugar', 'Creamer', 'Refill Fresh Mineral Water', 'Safety Box', 'Mini Bar', 'Clothes Rack', 'Mirror', 'Mosquito Repellent']
  },
  {
    id: 'deluxe',
    category: ' ',
    name: 'Deluxe Room',
    image: siteAssets.rooms.deluxeListingPrimary,
    secondaryImage: siteAssets.rooms.deluxeListingSecondary,
    imageAlt: 'Aerial view of the hotel pool and surrounding rooms',
    description: 'A tranquil tropical hideaway surrounded by palms and warm natural textures—crafted for restful nights after days spent swimming at Turtle Point.',
    amenities: ['Free Wi-Fi', 'Family Rooms', 'Non-Smoking Rooms', 'Electric Kettle', 'Tea/Coffee', 'Brown/White Sugar', 'Creamer', 'Refill Fresh Mineral Water', 'Safety Box', 'Mini Bar', 'Clothes Rack', 'Mirror', 'Mosquito Repellent']
  }
];

function RoomCard({ room, reverse = false }: { room: Room; reverse?: boolean }) {
  return (
    <article id={`${room.id}-room`} className={`room-card ${reverse ? 'room-card--reverse' : ''}`}>
      <div className="room-card__photo">
        <div className="room-card__image-frame">
          <Image src={room.image} alt={room.imageAlt} fill sizes="(max-width: 900px) 100vw, 58vw" loading={room.id === 'superior' ? 'eager' : undefined} className="room-card__image" />
        </div>
        <div className="room-card__image-frame room-card__image-frame--secondary">
          <Image src={room.secondaryImage} alt={`${room.name} alternate view`} fill sizes="(max-width: 900px) 100vw, 58vw" className="room-card__image" />
        </div>
      </div>
      <div className="room-card__content">
        <div>
          <span className="room-eyebrow">{room.category}</span>
          <h2>{room.name}</h2>
          <p className="room-card__description">{room.description}</p>
        </div>
        <dl className="room-specs">
          <div><dt>Room size</dt><dd>30 Square Meters</dd></div>
          <div><dt>Bed type</dt><dd>King Size Bed (180 cm x 200 cm)</dd></div>
        </dl>
        <div className="room-amenities">
          <div className="room-amenities__heading">
            <h3>Concept &amp; Amenities</h3>
          </div>
          <ul>
            {room.amenities.map(amenity => <li key={amenity}><span aria-hidden="true">✓</span>{amenity}</li>)}
          </ul>
        </div>
        <div className="room-detail-amenities">
          <h3>Private Bathroom</h3>
          <ul>
            {['Toilet Paper', 'Bath Towels', 'Shower', 'Toilet', 'Hair Dryer', 'Body Soap', 'Shampoo', 'Hand Soap', 'Toothbrush', 'Tooth Paste', 'Hot/Cold Water', 'Combs'].map(amenity => (
              <li key={amenity}><span aria-hidden="true">✓</span>{amenity}</li>
            ))}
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
