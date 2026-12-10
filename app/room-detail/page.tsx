import Image from 'next/image';
import Link from 'next/link';

type RoomId = 'superior' | 'deluxe';

type RoomDetails = {
  id: RoomId;
  name: string;
  setting: string;
  description: string;
  view: string;
  images: readonly { src: string; alt: string }[];
  amenities: readonly string[];
  bathroomAmenities: readonly string[];
};

const sharedRoomAmenities = [
  'Free Wi-Fi',
  'Family rooms',
  'Non-smoking rooms',
  'Electric kettle',
  'Tea/coffee',
  'Brown/white sugar',
  'Creamer',
  'Refill fresh mineral water',
  'Safety box',
  'Mini bar',
  'Clothes rack',
  'Mirror'
];

const sharedBathroomAmenities = [
  'Toilet paper',
  'Towels',
  'Shower',
  'Toilet',
  'Hair dryer',
  'Body soap',
  'Hand soap',
  'Toothbrush',
  'Comb'
];

const rooms: Record<RoomId, RoomDetails> = {
  superior: {
    id: 'superior',
    name: 'Superior Room',
    setting: ' ',
    description: 'Our signature sanctuary features warm natural wood finishes, crisp cream linens, and an open terrace for enjoying Gili Trawangan’s sea breeze.',
    view: 'Ocean breeze',
    images: [
      { src: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=1600&q=88', alt: 'Tropical room inspiration framed by lush greenery' },
      { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=88', alt: 'Warm open-air tropical interior' },
      { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=88', alt: 'Gili Trawangan beach and ocean' }
    ],
    amenities: ['Private terrace', 'Air conditioning', 'En-suite shower', 'Wi-Fi access', 'Tea & coffee', 'Daily housekeeping', ...sharedRoomAmenities],
    bathroomAmenities: sharedBathroomAmenities
  },
  deluxe: {
    id: 'deluxe',
    name: 'Deluxe Room',
    setting: ' ',
    description: 'A tranquil tropical hideaway surrounded by palms and warm natural textures—crafted for restful nights after days spent swimming at Turtle Point.',
    view: 'Tropical garden',
    images: [
      { src: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=88', alt: 'Tropical room inspiration with natural wood details' },
      { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=88', alt: 'Tropical beachfront and ocean' },
      { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=88', alt: 'Open tropical hotel interior' }
    ],
    amenities: ['Garden seating', 'Air conditioning', 'En-suite shower', 'Wi-Fi access', 'Tea & coffee', 'Daily housekeeping', ...sharedRoomAmenities],
    bathroomAmenities: sharedBathroomAmenities
  }
};

function RoomImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="room-detail-image" />;
}

export default async function RoomDetail({ searchParams }: { searchParams: Promise<{ room?: string | string[] }> }) {
  const params = await searchParams;
  const roomId: RoomId = params.room === 'deluxe' ? 'deluxe' : 'superior';
  const room = rooms[roomId];

  return (
    <div className="room-detail-page">
      <section className="room-detail-context">
        <div className="rooms-container room-detail-context__inner">
          <Link className="room-back-link" href="/rooms"><span aria-hidden="true">←</span> Back to All Rooms</Link>
          <nav className="room-switcher" aria-label="Room categories">
            {(Object.values(rooms)).map(option => (
              <Link
                key={option.id}
                href={`/room-detail?room=${option.id}`}
                className={option.id === roomId ? 'is-selected' : ''}
                aria-current={option.id === roomId ? 'page' : undefined}
              >
                {option.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="room-detail-section">
        <div className="rooms-container room-detail-layout">
          <div className="room-detail-gallery">
            <div className="room-detail-gallery__main">
              <RoomImage src={room.images[0].src} alt={room.images[0].alt} sizes="(max-width: 900px) 100vw, 58vw" />
            </div>
            <div className="room-detail-gallery__secondary">
              {room.images.slice(1).map(image => (
                <div className="room-detail-gallery__thumb" key={image.src}>
                  <RoomImage src={image.src} alt={image.alt} sizes="(max-width: 600px) 50vw, 29vw" />
                </div>
              ))}
            </div>
          </div>

          <article className="room-detail-card">
            <div>
              <span className="room-eyebrow">{room.setting}</span>
              <h1>{room.name}</h1>
              <p className="room-detail-card__description">{room.description}</p>
            </div>

            <dl className="room-detail-specs">
              <div><dt>Room size</dt><dd>Available on request</dd></div>
              <div><dt>Occupancy</dt><dd>Please inquire</dd></div>
              <div><dt>Bed setup</dt><dd>Please inquire</dd></div>
              <div><dt>View</dt><dd>{room.view}</dd></div>
            </dl>

            <div className="room-detail-amenities">
              <h2>Room amenities</h2>
              <ul>
                {room.amenities.map(amenity => <li key={amenity}><span aria-hidden="true">✓</span>{amenity}</li>)}
              </ul>
              <h3>Private Bathroom</h3>
              <ul>
                {room.bathroomAmenities.map(amenity => <li key={amenity}><span aria-hidden="true">✓</span>{amenity}</li>)}
              </ul>
              <p>Room photos and amenity details are illustrative; please confirm final inclusions with the hotel.</p>
            </div>

            <div className="room-detail-actions">
              <Link className="room-button room-button--solid" href={`/book-now?room=${room.id}`}>Book This Room</Link>
              <Link className="room-button room-button--outline" href="/contact">Ask the Hotel</Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
