'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './restaurant.module.css';

const categories = {
  Foods: [
    { name: 'Prawn', description: 'A vibrant island-inspired dish balanced with fresh herbs and local flavours.', image: '/images/foodsignature1.jpg' },
    { name: 'Beef/Chicken Skewer', description: 'A comforting signature dish finished with bright, savoury island accents.', image: '/images/foodsignature2.jpg' },
    { name: 'Beef Rib-Aye Aust (200gr)', description: 'Seasonal ingredients served with a fresh and generous dining experience.', image: '/images/foodsignature3.jpg' },
    { name: 'Ramen', description: 'A savoury ramen bowl served with comforting broth and classic toppings.', image: '/images/ramen.jpg' }
  ],
  Drinks: [
    { name: 'Sherly Temple', description: 'A crisp, refreshing signature drink with tropical citrus notes.', image: '/images/drinksignature1.jpg' },
    { name: 'Aperol Spritz', description: 'A colourful house special inspired by warm evenings over the sea.', image: '/images/drinksignature2.jpg' },
    { name: 'Lime Daiquiri', description: 'Fresh tropical flavours served chilled for a relaxed island moment.', image: '/images/drinksignature3.jpg' },
    { name: 'Pina Colada', description: 'A light and lively signature drink perfect for sunset gatherings.', image: '/images/pinacolana.jpeg' }
  ],
  Breakfast: [
    { name: 'HU\'U Egg Any Style', description: 'Freshly prepared eggs cooked to your preference, whether scrambled, fried, poached, or boiled, served with a delicious breakfast accompaniment.', image: '/images/breakfastplate2.jpg' },
    { name: 'Fruit Platter', description: 'A refreshing selection of fresh seasonal fruits, beautifully sliced and served to brighten your morning.', image: '/images/breakfastplate3.jpg' },
    { name: 'Banana/Pineapple Pancake', description: 'Fluffy golden pancakes topped with sweet banana or juicy pineapple, served fresh for a delightful breakfast experience.', image: '/images/breakfastplate4.jpg' }
  ]
};

type Category = keyof typeof categories;
const categoryNames = Object.keys(categories) as Category[];

export default function MenuTabs() {
  const [selected, setSelected] = useState<Category>('Foods');

  return (
    <div className={styles.menuShowcase}>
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
      <div className={styles.menuGallery} aria-label={`${selected} menu photos`}>
        {categories[selected].map((item, index) => (
          <figure
            className={`${styles.menuPhoto} ${index === 0 ? styles.menuPhotoMain : ''}`}
            key={item.image}
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 600px) 50vw, (max-width: 900px) 100vw, 40vw"
              className={styles.coverImage}
            />
            <figcaption className={styles.menuPhotoCaption}>{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
