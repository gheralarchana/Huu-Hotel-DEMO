'use client';

import { useState } from 'react';
import styles from './restaurant.module.css';

const categories = {
  Food: [
    { name: 'Grilled catch of the day', description: 'Local fish with island herbs and a seasonal side.' },
    { name: 'Tropical garden bowl', description: 'Fresh greens, local produce, and a bright house dressing.' },
    { name: 'Island prawn platter', description: 'Grilled prawns served with fresh lime and island sides.' }
  ],
  Drinks: [
    { name: 'Fresh island juice', description: 'Seasonal fruit blended fresh and served chilled.' },
    { name: 'Young coconut', description: 'A refreshing island classic, served straight from the shell.' },
    { name: 'Coffee & tea', description: 'A comforting cup to enjoy at any time of day.' }
  ],
  'Breakfast Plate': [
    { name: 'Hu’u island breakfast', description: 'Eggs, toast, and a selection of seasonal breakfast sides.' },
    { name: 'Tropical fruit plate', description: 'Fresh-cut island fruit, prepared daily.' },
    { name: 'Sunrise pancakes', description: 'Soft pancakes served with fruit and a touch of honey.' }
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
