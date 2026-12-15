# Luna Signature Stays – Website

A modern website built with **React**, **Vite** and **Tailwind CSS**.

## Run on your computer (VS Code)

1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open this folder in VS Code, then open the Terminal and run:

```bash
npm install
npm run dev
```

3. Open the link shown in the terminal (usually http://localhost:5173).

## Deploy to Vercel

**Option A – with GitHub (easiest)**
1. Upload this folder to a new GitHub repository.
2. Go to https://vercel.com → *Add New → Project* → choose your repository.
3. Vercel detects Vite automatically. Click **Deploy**.

**Option B – with the Vercel CLI**
```bash
npm i -g vercel
vercel
```

Build command: `npm run build` · Output folder: `dist`
The file `vercel.json` makes page links (like `/offers`) work when someone refreshes the page.

## Add your photos and video

1. Copy photos into `public/images/` and videos into `public/videos/`.
2. Open `src/data/media.js` and write the file path, for example:

```js
hero: "/images/hero.jpg",
video: "/videos/tour.mp4",
gallery: ["/images/bedroom.jpg", "/images/living.jpg", ...],
```

Empty text shows a “coming soon” placeholder. Tip: keep photos under 500 KB each (use jpg or webp) and the video under 30 MB.

## Change business details

- `src/data/site.js` – WhatsApp number, email, address, booking links (Agoda, Booking.com, Trip.com)
- `src/data/content.js` – packages, tours, offers, FAQ, KL guide, price months
- `src/data/places.js` – places on the nearby map
- `src/index.css` – brand colors (taken from the logo) and fonts
- `public/logo.png` – the logo (replace with your original file for the sharpest result)

## Project structure

```
src/
  components/   Header, Footer, Media, Gallery, Card, Button ...
  pages/        Home, Stay, Packages, Tours, Nearby, Guide, FAQ, Offers, Booking, Contact
  data/         All editable text, places and media paths
```
