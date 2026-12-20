'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './restaurant.module.css';

const categories = {
  Foods: [
    { name: 'Island Signature Bowl', description: 'A vibrant island-inspired dish balanced with fresh herbs and local flavours.', image: '/images/foodsignature1.jpg' },
    { name: 'Seaside Pasta Selection', description: 'A comforting signature pasta finished with bright, savoury island accents.', image: '/images/foodsignature2.jpg' },
    { name: 'Tropical Chef\'s Plate', description: 'Seasonal ingredients served together for a fresh and generous dining experience.', image: '/images/foodsignature3.jpg' }
  ],
  Drinks: [
    { name: 'Ocean Breeze', description: 'A crisp, refreshing signature drink with tropical citrus notes.', image: '/images/drinksignature1.jpg' },
    { name: 'Island Sunset', description: 'A colourful house special inspired by warm evenings over the sea.', image: '/images/drinksignature2.jpg' },
    { name: 'Tropical Cooler', description: 'Fresh tropical flavours served chilled for a relaxed island moment.', image: '/images/drinksignature3.jpg' },
    { name: 'Golden Hour Spritz', description: 'A light and lively signature drink perfect for sunset gatherings.', image: '/images/drinksignature4.jpg' }
  ],
  Breakfast: [
    { name: 'Island Sunrise Plate', description: 'A satisfying breakfast with eggs, toast, fruit, and fresh island sides.', image: '/images/breakfastplate1.jpg' },
    { name: 'HU\'U Tropical Breakfast', description: 'A balanced morning plate featuring tropical flavours and a hearty finish.', image: '/images/breakfastplate2.jpg' },
    { name: 'Coastal Morning Selection', description: 'Fresh breakfast favourites arranged for an easy start by the sea.', image: '/images/breakfastplate3.jpg' },
    { name: 'Island Fruit & Grain', description: 'A lighter breakfast with fresh fruit, grains, and wholesome toppings.', image: '/images/breakfastplate4.jpg' }
  ]
};

type Category = keyof typeof categories;
const categoryNames = Object.keys(categories) as Category[];

export default function MenuTabs() {
  const [selected, setSelected] = useState<Category>('Foods');

  return (
    <div className={styles.menu}>
      <div className={styles.menuTabs} role="group" aria-label="Menu categories">
        {categoryNames.map(category => (
          <button
            type="button"
            key={category}
            className={`${styles.menuTab} ${selected === category ? styles.menuTabActive : ''}`}
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className={styles.menuPanel} aria-live="polite">
        {categories[selected].map(item => (
          <article className={styles.menuItem} key={item.image}>
            <div className={styles.signatureItem}>
              <div className={styles.signatureImage}>
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 600px) 45vw, 160px" className={styles.coverImage} />
              </div>
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
