# HU'U Beach Front Hotel Image Asset Guide

## Central configuration

All main image selections are centralized in `lib/site-assets.ts`. Replace a path there instead of changing page components.

## Required assets

| Folder | Recommended size | Ratio | Component |
|---|---:|---|---|
| `public/images/home/` | 1920 x 1080 px | 16:9 | Home hero slider, location preview |
| `public/images/about/` | 1600 x 1000 px | 16:10 | About editorial and development story |
| `public/images/rooms/` | 1600 x 1200 px | 4:3 | Superior corridor and bedroom; Deluxe pool and bedroom |
| `public/images/restaurant/` | 1600 x 1000 px | 16:10 | Restaurant hero, dining moments, menu signature images |
| `public/images/facilities/` | 1200 x 900 px | 4:3 | Eight facility cards |
| `public/images/gallery/` | 1600 x 1200 px or taller | 4:3 or portrait | Gallery grid and lightbox |
| `public/images/promotions/` | 1790 x 2240 px | 4:5 | Promotional popup |
| `public/images/maps/` | 1920 x 1080 px | 16:9 | Official Gili Trawangan island map |

## Replacement instructions

1. Copy the approved photograph into the matching folder.
2. Use a descriptive lowercase filename, for example `deluxe-pool-view.jpg`.
3. Update the matching path in `lib/site-assets.ts`.
4. Keep the original recommended ratio; the components use `object-cover` or `object-contain` where appropriate.
5. Add concise descriptive alt text in the configuration or in the page component.
6. Run `npm run build` after replacing assets.

## Important placeholders

- About Us history and philosophy copy is placeholder editorial copy.
- Room, restaurant, facility, gallery, and popup images may currently reuse existing project photographs.
- The location page is an image/configuration placeholder and still requires the official hotel island map.
- Google review fields require separate hotel and restaurant Place IDs plus a secure backend/API integration.
- Booking.com requires the hotel's official property URL.
