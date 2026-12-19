export const siteAssets = {
  home: {
    hero: [
      { src: '/images/main_slider3.jpg', alt: 'Hu’u Beach Front Hotel close to the Gili Trawangan shoreline' },
      { src: '/images/hero3.jpg', alt: 'Hotel courtyard and swimming pool beside the tropical gardens' },
      { src: '/images/hero4.jpg', alt: 'Afternoon atmosphere around the hotel and pool' },
      { src: '/images/hero5.jpg', alt: 'Swimming pool and beachfront lounge area' },
      { src: '/images/hero6.jpg', alt: 'Hotel bedroom interior with natural wood details' }
    ],
    welcome: '/images/bamboo.jpg',
    sunrise: '/images/sunrise.png',
    sunset: '/images/main_slider2.jpg',
    turtle: '/images/main_slider4.jpg',
    superior: '/images/deluxe.jpg',
    deluxe: '/images/premium.jpg',
    location: '/images/main_slider3.jpg'
  },
  about: {
    hero: '/images/main_slider5.jpg',
    story: '/images/aboutusmain.jpg',
    gallery: [
      {
        src: '/images/sunriseandsunsets.jpg',
        alt: 'Golden evening light over the water near Gili Trawangan',
        caption: 'Light over the Lombok Strait',
        layout: 'galleryBeach'
      },
      {
        src: '/images/premium.jpg',
        alt: 'A welcoming hotel room with warm natural-wood details',
        caption: 'A restful place to return to',
        layout: 'galleryRoom'
      },
      {
        src: '/images/tropicalsetting.jpg',
        alt: 'Open-air dining amid the tropical setting at HU’U Beach Front Hotel',
        caption: 'Dining in the tropics',
        layout: 'galleryDining'
      },
      {
        src: '/images/main_slider5.jpg',
        alt: 'Poolside loungers and umbrellas at HU’U Beach Front Hotel',
        caption: 'Time to unwind by the pool',
        layout: 'galleryGarden'
      }
    ],
    location: '/images/main_slider3.jpg',
    closing: '/images/sunrise.png'
  },
  rooms: {
    superiorCorridor: '/images/hero1.jpg',
    superiorBedroom: '/images/superior.jpeg',
    deluxePool: '/images/main_slider5.jpg',
    deluxeBedroom: '/images/deluxe.jpeg',
    superiorListingPrimary: '/images/hero1.jpg',
    superiorListingSecondary: '/images/hero6.jpg',
    deluxeListingPrimary: '/images/hero6.jpg',
    deluxeListingSecondary: '/images/premium.jpg'
  },
  dining: {
    hero: '/images/resto1.jpg',
    main: '/images/resto_main.jpg',
    beachfront: '/images/main_slider2.jpg',
    tropical: '/images/tropicalsetting.jpg',
    goldenHour: '/images/cocktail.jpg',
    breakfast: '/images/breakfast.jpg',
    foods: ['/images/food_banner.jpg', '/images/food_dining.jpg', '/images/fruits.jpg'],
    drinks: ['/images/cocktail.jpg', '/images/fruits.jpg', '/images/breakfast.jpg']
  },
  facilities: {
    hero: '/images/main_slider5.jpg',
    pool: '/images/main_slider5.jpg',
    loungers: '/images/hero5.jpg',
    wifi: '/images/images7.jpg',
    restaurant: '/images/resto_main.jpg',
    bike: '/images/hero3.jpg',
    excursion: '/images/main_slider2.jpg',
    roomService: '/images/food_dining.jpg',
    laundry: '/images/restofaci.jpg'
  },
  gallery: [
    '/images/hero1.jpg',
    '/images/hero2.jpg',
    '/images/hero3.jpg',
    '/images/hero4.jpg',
    '/images/hero5.jpg',
    '/images/hero6.jpg',
    '/images/main_slider1.jpg',
    '/images/main_slider2.jpg',
    '/images/main_slider3.jpg',
    '/images/main_slider4.jpg',
    '/images/main_slider5.jpg',
    '/images/main_slider6.jpg'
  ],
  map: '/images/main_slider3.jpg'
} as const;
