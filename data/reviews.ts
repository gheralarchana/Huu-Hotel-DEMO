export type ReviewCategory = 'hotel' | 'restaurant';
export type ReviewSource = 'demo' | 'google';
export type GuestReview = {
  id: string;
  category: ReviewCategory;
  guestName: string;
  initials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  title: string;
  comment: string;
  source: ReviewSource;
};

export const reviewSummary = {
  rating: '4.8',
  totalReviews: 128,
  distribution: [
    { stars: 5, percentage: 88 },
    { stars: 4, percentage: 8 },
    { stars: 3, percentage: 3 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 0 }
  ]
} as const;

export const reviewData: Record<ReviewCategory, readonly GuestReview[]> = {
  hotel: [
    {
      id: 'hotel-michael-anderson',
      category: 'hotel',
      guestName: 'Michael Anderson',
      initials: 'MA',
      rating: 5,
      date: '2026-11-18',
      title: 'A Wonderful Beachfront Experience',
      comment: 'Beautiful beachfront location, comfortable rooms, and very welcoming staff. We truly enjoyed our stay.',
      source: 'demo'
    },
    {
      id: 'hotel-sarah-williams',
      category: 'hotel',
      guestName: 'Sarah Williams',
      initials: 'SW',
      rating: 5,
      date: '2026-10-24',
      title: 'Peaceful Stay in Lombok',
      comment: 'A relaxing atmosphere with beautiful scenery. The location is perfect for enjoying the beach.',
      source: 'demo'
    },
    {
      id: 'hotel-james-miller',
      category: 'hotel',
      guestName: 'James Miller',
      initials: 'JM',
      rating: 5,
      date: '2026-09-12',
      title: 'A Lovely Island Retreat',
      comment: 'A calm place to return to after a day exploring the island. The team made us feel very welcome.',
      source: 'demo'
    },
    {
      id: 'hotel-olivia-brown',
      category: 'hotel',
      guestName: 'Olivia Brown',
      initials: 'OB',
      rating: 4,
      date: '2026-08-03',
      title: 'Relaxed Days by the Sea',
      comment: 'We loved the tropical setting and easy access to the shoreline. A lovely base for a few quiet days.',
      source: 'demo'
    },
    {
      id: 'hotel-noah-davis',
      category: 'hotel',
      guestName: 'Noah Davis',
      initials: 'ND',
      rating: 5,
      date: '2026-07-17',
      title: 'Warm Welcome on Arrival',
      comment: 'The atmosphere felt easy and welcoming from the moment we arrived. We enjoyed the garden and beach.',
      source: 'demo'
    }
  ],
  restaurant: [
    {
      id: 'restaurant-daniel-carter',
      category: 'restaurant',
      guestName: 'Daniel Carter',
      initials: 'DC',
      rating: 5,
      date: '2026-11-15',
      title: 'Amazing Dining Experience',
      comment: 'Delicious food, friendly service, and a beautiful atmosphere. Definitely worth visiting.',
      source: 'demo'
    },
    {
      id: 'restaurant-emma-thompson',
      category: 'restaurant',
      guestName: 'Emma Thompson',
      initials: 'ET',
      rating: 4,
      date: '2026-10-09',
      title: 'Lovely Restaurant',
      comment: 'Enjoyed the food and the tropical atmosphere. A great place to spend time with family.',
      source: 'demo'
    },
    {
      id: 'restaurant-lucas-martin',
      category: 'restaurant',
      guestName: 'Lucas Martin',
      initials: 'LM',
      rating: 5,
      date: '2026-09-20',
      title: 'Dinner with an Island View',
      comment: 'A relaxed setting, thoughtful service, and a memorable evening after a day by the water.',
      source: 'demo'
    },
    {
      id: 'restaurant-amelia-clark',
      category: 'restaurant',
      guestName: 'Amelia Clark',
      initials: 'AC',
      rating: 5,
      date: '2026-08-11',
      title: 'A Tropical Dining Favourite',
      comment: 'We enjoyed a leisurely meal in the open-air setting. The staff were kind and attentive.',
      source: 'demo'
    },
    {
      id: 'restaurant-ethan-lewis',
      category: 'restaurant',
      guestName: 'Ethan Lewis',
      initials: 'EL',
      rating: 4,
      date: '2026-07-02',
      title: 'A Pleasant Evening',
      comment: 'Good food and a laid-back atmosphere. It was a lovely spot to unwind with friends.',
      source: 'demo'
    }
  ]
};

export const googleProfileUrls = {
  hotel: process.env.NEXT_PUBLIC_GOOGLE_HOTEL_PROFILE_URL?.trim() || '',
  restaurant: process.env.NEXT_PUBLIC_GOOGLE_RESTAURANT_PROFILE_URL?.trim() || ''
} as const;
