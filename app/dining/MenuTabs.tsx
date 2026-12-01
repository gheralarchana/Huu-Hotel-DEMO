'use client';

import { useState } from 'react';
import styles from './restaurant.module.css';

const categories = {
  Food: [
    { name: 'Fresh catch of the day', description: 'Grilled with island herbs and a seasonal side.' },
    { name: 'Tropical garden bowl', description: 'Colourful greens, local produce, and a bright house dressing.' },
    { name: 'Island breakfast plate', description: 'A relaxed start with fruit and breakfast favourites.' }
  ],
  Drinks: [
    { name: 'Fresh island juice', description: 'A refreshing selection inspired by seasonal fruit.' },
    { name: 'Young coconut', description: 'A simple island classic, served chilled.' },
    { name: 'Coffee & tea', description: 'A comforting cup to enjoy at any time of day.' }
  ],
  Cocktails: [
    { name: 'Sunset citrus spritz', description: 'Bright citrus notes for golden-hour sipping.' },
    { name: 'Island spice cooler', description: 'Aromatic spice balanced with a refreshing finish.' },
    { name: 'Tropical garden fizz', description: 'A vibrant, alcohol-free island-inspired refresher.' }
  ],
  Desserts: [
    { name: 'Coconut panna cotta', description: 'A silky coconut dessert with seasonal fruit.' },
    { name: 'Island fruit sorbet', description: 'A cool, bright finish inspired by tropical fruit.' },
    { name: 'Seasonal fruit plate', description: 'A light selection of fresh island fruit.' }
  ]
};

type Category = keyof typeof categories;
const categoryNames = Object.keys(categories) as Category[];

export default function MenuTabs() {
  const [selected, setSelected] = useState<Category>('Food');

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
          <article className={styles.menuItem} key={item.name}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
