# MegaMart — Vanilla CSS → Tailwind CSS (Responsive)

Aapka pura React app ab **100% Tailwind utility classes** par chalta hai.
Purana **1295-line `index.css`** hata diya gaya hai — uski jagah sirf **~90 lines** ka
theme file hai (brand colors + 3 keyframes), kyunki baaki sab Tailwind se ho jaata hai.

---

## 1. Kya-kya badla

| Before | After |
|---|---|
| 1295 lines vanilla CSS, 90+ custom classes | Tailwind utilities inline, `index.css` = 90 lines |
| `.nav`, `.part-2`, `.phoneDetails`, `.footer-container` … | `flex`, `grid`, `gap-3`, `px-4 sm:px-6 lg:px-10` … |
| Koi responsive breakpoint nahi (sirf footer ka ek `@media`) | **Mobile-first**: `sm: md: lg:` har section par |
| Mobile pe layout toot jaata tha | 2-col → 3 → 4 → 7/9/10 col grids |
| Sidebar `left: -250px` inline style | `-translate-x-full` + backdrop + smooth transition |
| Desktop-only navbar | Mobile pe search full-width, account/cart icon-only |
| PDP fixed `90vh` + `width: 10%/55%/45%` | Mobile pe stacked, `lg:` pe 3-column |

### Naye responsive behaviours

- **Navbar** — sticky, mobile pe hamburger drawer (backdrop + slide animation), search bar
  full-width, `Sign Up / Cart` labels `sm:` se upar dikhte hain.
- **Category pills** — mobile pe horizontal scroll (`no-scrollbar`), `md:` pe evenly spread.
- **Smartphones** — `grid-cols-2 → sm:3 → md:4 → lg:7`
- **Top Categories** — `grid-cols-3 → sm:4 → md:5 → lg:10`
- **Daily Essentials** — `grid-cols-2 → sm:3 → md:4 → lg:9`
- **Product listing** (`/Products`, `/AllProducts`) — `2 → 3 → 4 → 6` col
- **PDP** — mobile: image → thumbnails row → details; desktop: thumbnails (left) +
  image (middle) + details (right). Quantity + CTA buttons mobile pe stack hote hain.
- **Footer** — mobile/tablet pe stacked, `lg:` pe 3 columns.
- **Login** — modal card max-width ke saath, mobile pe fit.
- **Images** — fixed `vh` heights ki jagah `aspect-square` / fixed `h-32` + `object-contain`,
  isliye kabhi stretch ya overflow nahi hoga.
- **Accessibility** — `aria-label` on icon buttons, `:focus-visible` ring, `prefers` friendly.

---

## 2. Chalane ka tarika

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run preview
```

Ye project **Tailwind v4** use karta hai (`@import "tailwindcss";` + `@theme`),
aur Vite plugin `@tailwindcss/vite` se compile hota hai — koi `tailwind.config.js`
ki zaroorat nahi.

---

## 3. Apne existing project mein kaise daalein

1. `src/components/*.jsx` files apne project ke `src/components/` mein copy karo.
2. `src/index.css` ko is project wale se replace kar do.
3. `src/App.jsx` bhi replace kar do (isme layout grids + import fixes hain).
4. `package.json` mein ye dev dependencies add karo:

```bash
npm i -D tailwindcss @tailwindcss/vite
```

5. `vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ plugins: [react(), tailwindcss()] });
```

### Agar aap Tailwind **v3** par ho

`index.css` ko aise badlo:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body { max-width: 100vw; overflow-x: hidden; }
  button { cursor: pointer; }
}
@layer utilities {
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
}
@keyframes popup { 0% { scale: 0 } 50% { scale: .5 } 100% { scale: 1 } }
@keyframes imageAppear { from { opacity: 0; transform: scale(.96) } to { opacity: 1; transform: scale(1) } }
@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
```

Aur `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#008ecc",
        "brand-light": "#128ff5",
        ink: "#1a1a1a",
      },
      fontFamily: {
        sans: ['"Segoe UI"', "Tahoma", "Geneva", "Verdana", "sans-serif"],
      },
    },
  },
  plugins: [],
};
```

> Note: v3 mein `text-ink` / `bg-brand` tabhi chalega jab upar wala `colors` config ho.

---

## 4. Fixes jo saath mein ho gaye

Conversion ke dauraan 4 bugs bhi theek kiye:

1. `App.jsx` mein `import Aisehi from "./components/Aisehi"` tha — file hi nahi thi → **hata diya**.
2. `import Footer from "./components/footer"` — Linux case-sensitive hai, file `Footer.jsx` hai → **fix**.
3. `ListSortDescending` icon purane lucide versions mein nahi hota → **`Menu`** use kiya
   (har version mein available).
4. `AllCategoryProducts` ko `productId` prop pass hi nahi ho raha tha → ab pass hota hai
   (isliye `/AllProducts` se product kholne par `storeItem` undefined nahi aata).
5. Routes `path="AllProducts"` (relative) the → **`/AllProducts`** absolute kiye.

---

## 5. Search + Add To Cart (naya feature)

### Search bar — ab actually kaam karta hai
- Navbar ka search input ek `<form>` hai. **Enter** dabao ya search icon click karo.
- Query `encodeURIComponent` hoke route par jaati hai: `/Search?q=phone`
- Naya page **`SearchResults.jsx`** `useSearchParams()` se `q` padhta hai aur
  `https://dummyjson.com/products/search?q=...` call karta hai.
- Teen states handle hue hain: **loading** (spinner), **empty** ("Kuch nahi mila" + Go To Home),
  aur **results grid** (`2 → 3 → 4 → 5 → 6` columns, sm/md/lg/xl).
- Input mein clear (✕) button hai; native webkit clear button hide kiya gaya hai
  taaki double ✕ na dikhe.

### Cart — Context + localStorage
`src/context/CartContext.jsx` poora cart engine hai:

```jsx
const {
  cart,            // [{ id, title, image, price, originalPrice, brand, quantity }]
  addToCart,       // (product, qty = 1)  → same id ho to quantity badh jaati hai
  removeFromCart,  // (id)                → poora item hata deta hai
  updateQuantity,  // (id, qty)           → qty < 1 ho to item remove
  clearCart,       // ()
  isInCart,        // (id) => boolean
  totalItems,      // sum of quantities
  subtotal,        // sum of price * qty
  totalSavings,    // sum of (originalPrice - price) * qty
} = useCart();
```

Har change par cart `localStorage` key **`megamart_cart`** mein save hota hai —
refresh karne par cart wapas milta hai. `main.jsx` mein `<CartProvider>` wrap kiya gaya hai.

### Cart page (`/Cart`) — `Cart.jsx`
- **Empty state**: ShoppingBag icon + "Aapka cart khaali hai" + "Shopping Shuru Karo" button.
- **Item row**: image, brand, title, price × qty, kata hua original price,
  **🗑 Trash2 remove button** (har item ke liye), aur `− / +` quantity stepper.
- **Price Details** (desktop par `lg:sticky lg:top-24`): Price (N items), Delivery
  (₹500 se zyada par **FREE**, warna ₹49), **Total Amount**, aur green savings note
  ("Aap is order par ₹X bacha rahe ho 🎉").
- Header mein **Clear all** button.
- Home page ke teen sections (Smartphones / Top Categories / Daily Essentials) sirf
  `/` par render hote hain — Cart aur Search page par nahi (`isHome` check in `App.jsx`).

### Navbar cart badge
`useCart().totalItems` se live count aata hai. 0 hone par badge hide rehta hai,
warna orange circle mein number dikhta hai — click karne par `/Cart` khulta hai.

### Product page se cart
`SeenProduct.jsx` mein:
- **Add To Cart** → `addToCart(cartPayload, quantity)`, button 1.6s ke liye green
  "✓ Added" ban jaata hai.
- **Buy Now** → cart mein add karke seedha `/Cart` par le jaata hai.

---

## 6. File structure

```
megamart-tailwind/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css          ← 90 lines (theme + keyframes only)
    ├── App.jsx
    ├── context/
    │   └── CartContext.jsx    ← cart state + localStorage
    └── components/
        ├── Navbar.jsx         ← functional search + live cart badge
        ├── SearchResults.jsx  ← /Search?q= page
        ├── Cart.jsx           ← /Cart page (remove + qty + summary)
        ├── Dropdowns.jsx
        ├── Hero.jsx
        ├── Hero_2.jsx
        ├── Hero_3.jsx
        ├── HeroSectionNavbar.jsx
        ├── Footer.jsx
        ├── LoginPages.jsx
        ├── SeenProduct.jsx
        ├── ExtraProdcts.jsx
        ├── AllProducts.jsx
        └── AllCategoryProducts.jsx
```
