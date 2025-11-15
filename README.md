<div align="center">
  <img src="./assets/images/icon.png" alt="Mandir Darshan Icon" width="120" />
  <h1>Mandir Darshan</h1>
  <p><strong>Discover sacred temples, explore featured pujas, and plan your spiritual journey.</strong></p>
</div>

Mandir Darshan is a React Native + Expo application focused on providing an elegant, fast and intuitive interface for browsing Indian temples, viewing upcoming pujas, and interacting with temple-focused actions like booking, live darshan (placeholder), donations, and prasad ordering (future hooks). The UI is optimized for mobile while remaining responsive for larger viewports thanks to dynamic column calculations in the Explore screen.

---
## ✨ Core Features
- Temple Exploration Grid: Responsive masonry-like layout (`app/index.tsx`) adapting columns based on screen width.
- Featured Carousel: Horizontally scrollable curated temples with ratings (`components/FeaturedTemples.tsx`).
- Rich Temple Cards: Images, deity badges, timings, distance, actions (`components/TempleCard.tsx`).
- Upcoming Pujas: Lightweight schedule preview with status indicators (Confirmed/Pending) on Home.
- Search & Filter: Temple list screen (`app/temple.tsx`) supports region filters + name/location search.
- Categories & Quick Actions: Visual shortcuts for future functional modules (Book Puja, Live Darshan, Donate, Order Prasad).
- Profile Dashboard: User snapshot with stats, avatar, quick action menu (`app/profile.tsx`).
- Consistent Brand Theme: Warm saffron (`#FF9933`) palette for Hindu devotional aesthetic.

---
## 🧱 Screen Overview
| Screen | Purpose | Key Components |
| ------ | ------- | -------------- |
| Explore (`index`) | Browse upcoming temple-centered pujas | `Card` list from `templeData` |
| Home (`home`) | Personalized greeting, pujas, categories, featured temples | `FeaturedTemples` + inline lists |
| Temple (`temple`) | Deep temple discovery with filtering + search | `TempleCard`, filters, search bar |
| Profile (`profile`) | User identity, stats, navigational actions | Avatar, stats, menu list |

Tabs defined in `_layout.tsx` using `expo-router`'s `Tabs` API.

---
## 📂 Project Structure
```
app/              # Route-based screens (expo-router)
components/       # Reusable UI building blocks (Card, TempleCard, FeaturedTemples)
data/             # Static data sources (temples, templeData)
assets/images/    # Icon + temple imagery + user placeholder
types/            # Type declarations (images)
global.css        # NativeWind / CSS interop styling entry
tailwind.config.js# Tailwind & NativeWind config
app.json          # Expo app configuration (name, icon, splash, package id)
eas.json          # (Build config if needed later)
```

---
## 🧪 Data Model (Temple)
Example object (`data/temples.ts`):
```ts
{
  id: number;
  name: string;          // Temple name
  location: string;      // City / State
  region: string;        // Filter grouping (North, South, etc.)
  deity: string;         // Primary deity
  image: any;            // Static asset import
  rating: number;        // User/community rating
  distance: string;      // Relative distance (placeholder)
  timings: string;       // Opening hours
  description: string;   // Short highlight
}
```

Explore cards (`data/data.ts`) use a slightly different shape geared around upcoming puja metadata.

---
## 🛠 Tech Stack
- Expo SDK 54 & Expo Router 6
- React 19 / React Native 0.81
- TypeScript for static typing
- NativeWind (Tailwind-like utility classes) + `react-native-css-interop`
- `expo-image` for optimized image rendering
- `@expo/vector-icons` (Ionicons) for consistent iconography

---
## 🎨 Styling & Theming
- Utility-first styling via NativeWind classes (e.g. `rounded-2xl`, `text-gray-700`).
- Global CSS hydration through `global.css` with Expo Router entry.
- Saffron (`#FF9933`) used as primary accent for brand cohesion.
- Light surfaces, subtle elevation and rounded shapes to convey softness / devotion.

---
## ⚙️ Design & Performance Notes
- Image assets locally bundled for instant load and offline readiness.
- `memo` applied on `TempleCard` and `Card` to avoid unnecessary re-renders in large lists.
- Dynamic column calculation in Explore avoids cramped layouts on tablets / web.
- Stateless mock data allows easy future swap for API layer or local database.

---
## 🚀 Future Enhancements
- Real booking flow & puja scheduling backend.
- Live darshan streaming integration (HLS / DASH player).
- Donation & payment gateway (UPI / Cards).
- Prasad ordering + order tracking.
- User authentication & secure session management.
- Favorites / wishlists & personalized recommendations.
- Accessibility polishing: larger font scaling + improved contrast variants.

---
## 🤝 Contributing
Currently a personal project. Feel free to fork and experiment. Suggested workflow:
1. Clone & install dependencies.
2. Add feature module under `components` / route under `app/`.
3. Keep data mocks in `data/` until backend is ready.
4. Prefer functional components + hooks.

---
## 📄 License
No explicit license defined yet. Treat as "All Rights Reserved" unless a license file is added.

---
## 📬 Contact
For questions or collaboration ideas, open an issue or reach out directly.

---
Made with devotion and code. 🙏
