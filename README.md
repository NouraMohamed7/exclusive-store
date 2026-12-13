# Exclusive - online store front end

Customer storefront and admin dashboard for an online shop, built with React and Vite.
This is the front end of a three-person Deep Dive 25 team project; the API it was built
against belonged to the team and is offline today, so the site runs on sample data that
ships with the repo (see [Demo mode](#demo-mode)).

**Live demo:** https://exclusive-store-noura.vercel.app *(placeholder - replaced after the first deploy)*

## What is in here

Customer side:

- Home page with a hero slider, flash sales with a rolling countdown, category slider,
  explore section and new arrivals
- Product list with sorting, category pages, and a product page with quantity picker and
  related products
- Cart and wishlist (kept in `localStorage`)
- Checkout with a billing form and totals calculated from the real cart
- Sign up, login and a profile page

Admin side (`/admin`, admin accounts only):

- Products table, users table, categories and contact messages

## Tech

React 19, Vite 7, React Router 7, Bootstrap 5 + react-bootstrap, Axios, Swiper,
framer-motion, sweetalert2, react-toastify, react-icons. ESLint with the standard Vite
React config.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Demo mode

`src/config.js` holds one switch:

```js
export const DEMO_MODE = true;
export const API_BASE_URL = "https://backend-gules-six-47.vercel.app/api";
```

With `DEMO_MODE = true`:

- Products and categories come from `src/data/demoData.js` (16 sample products with
  placeholder SVG images in `src/assets/demo/`). Names, prices and stock are invented.
- A banner on every page says the site is a demo and that the catalogue is sample data.
- Sign-in works against two demo accounts that exist only in the browser:
  `shopper@exclusive.demo` / `demo1234` (shopper) and `admin@exclusive.demo` /
  `demo1234` (admin, opens `/admin`).
- The cart, wishlist and session live in `localStorage`. Checkout calculates real totals
  from the cart but places no order and takes no payment.
- The admin panels show the sample data and refuse every write.

Set `DEMO_MODE = false` (and point `API_BASE_URL` at a running API) to go back to the
team's endpoints. Nothing else changes.

## Project layout

```
src/
  Apis/            one file per API area; each call has a demo path and a real API path
  assets/          fonts (2 used), images, demo product images
  common/          header, footer, product card, small widgets
  component/       pages and page sections
  context/         Products, Cart and Wishlist contexts
  data/demoData.js sample catalogue, demo users and messages
  hook/useCart.js  cart totals helper
  config.js        DEMO_MODE and API base URL
```

## Team

Deep Dive 25 team project. Front end: Zena Ahmed, Noura Mohamed, Nehal Reda.
Backend: Menna Elgharabawi, Alaa, Khaled Mahmoud. Flutter: Ahmed Ewaida.

## Deploying

The repo deploys to Vercel as a static Vite site. `vercel.json` rewrites every path to
`index.html` so client-side routes such as `/products` and `/admin` work on a direct
load.
