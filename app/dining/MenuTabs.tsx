'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './restaurant.module.css';

const categories = {
  Foods: [
    { name: 'Signature dish placeholder', description: 'Replace with the approved food name and description.', image: '/images/food_banner.jpg' },
    { name: 'Signature dish placeholder', description: 'Replace with the approved food name and description.', image: '/images/food_dining.jpg' },
    { name: 'Signature dish placeholder', description: 'Replace with the approved food name and description.', image: '/images/fruits.jpg' }
  ],
  Drinks: [
    { name: 'Signature drink placeholder', description: 'Replace with the approved drink name and description.', image: '/images/cocktail.jpg' },
    { name: 'Signature drink placeholder', description: 'Replace with the approved drink name and description.', image: '/images/fruits.jpg' },
    { name: 'Signature drink placeholder', description: 'Replace with the approved drink name and description.', image: '/images/breakfast.jpg' }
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
        {categories[selected].map((item, index) => (
          <article className={styles.menuItem} key={`${selected}-${index}`}>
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
