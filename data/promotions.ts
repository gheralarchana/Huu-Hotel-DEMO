export type PromotionSlide = {
  id: string;
  title: string;
  description: string;
  highlight: string;
  actionLabel: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const promotions: readonly PromotionSlide[] = [
  {
    id: 'beachfront-escape',
    title: 'Exclusive Beachfront Escape',
    description: "Enjoy a relaxing tropical getaway at HU'U BeachFront Hotel.",
    highlight: 'Special Stay Offer',
    actionLabel: 'Explore Our Rooms',
    href: '/rooms',
    image: '/images/popup/popup1.jpeg',
    imageAlt: 'HU’U BeachFront Hotel promotional offer'
  },
  {
    id: 'taste-of-paradise',
    title: 'A Taste of Paradise',
    description: 'Discover delightful dining experiences in our tropical restaurant.',
    highlight: 'Restaurant Special',
    actionLabel: 'Explore Restaurant',
    href: '/dining',
    image: '/images/popup/popup2.jpeg',
    imageAlt: 'HU’U BeachFront Hotel dining promotion'
  },
  {
    id: 'lombok-getaway',
    title: 'Your Perfect Lombok Getaway',
    description: 'Experience the beauty of Lombok and enjoy unforgettable moments by the beach.',
    highlight: 'Limited Time Offer',
    actionLabel: 'Book Your Stay',
    href: '/book-now',
    image: '/images/popup/popup3.jpeg',
    imageAlt: 'HU’U BeachFront Hotel limited-time promotion'
  }
];
