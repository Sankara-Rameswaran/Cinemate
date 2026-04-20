# 🎬 Cinemate

A premium, Netflix-inspired movie discovery app built with React and the OMDb API.

---

## ✨ Features

- 🔍 **Smart Search** — Debounced search with type filters (Movies / Series / Episodes)
- 🎬 **Movie Cards** — Poster, title, year, type badge, IMDb rating, watchlist toggle
- 📄 **Full Detail Page** — Plot, cast, director, ratings from multiple sources, genres
- ⭐ **Watchlist** — Add/remove favorites, persisted in `localStorage`, with stats
- 🔥 **Trending & Classics** — Curated rows using popular IMDb IDs
- 🎠 **Hero Carousel** — Auto-rotating featured film highlight
- 🌙 **Dark Theme** — Cinematic dark UI with gold accents
- 📱 **Responsive** — Mobile-first, works on all screen sizes
- 💀 **Skeleton Loading** — Shimmer placeholders while content loads
- 🖼️ **Image Fallbacks** — Placeholder for missing posters
- ⚡ **Error Handling** — Friendly messages for all failure states

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Get your free OMDb API key

1. Go to [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Register for a **free** account (1,000 daily requests)
3. Check your email and activate the key

### 3. Add your API key

Open `src/services/api.js` and replace the API key:

```js
const API_KEY = "YOUR_API_KEY_HERE"; // ← paste your key here
```

### 4. Start the app

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
cinemate/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with mobile menu
│   │   ├── Footer.jsx          # Site footer
│   │   ├── MovieCard.jsx       # Individual movie card
│   │   ├── MovieRow.jsx        # Horizontal scrollable movie row
│   │   ├── SearchBar.jsx       # Styled search input
│   │   ├── SkeletonCard.jsx    # Shimmer loading placeholder
│   │   ├── EmptyState.jsx      # Empty/error UI states
│   │   └── HeroSection.jsx     # Auto-rotating hero carousel
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page with rows
│   │   ├── SearchPage.jsx      # Search & discover page
│   │   ├── MovieDetailPage.jsx # Full movie details
│   │   ├── WatchlistPage.jsx   # Saved movies list
│   │   └── NotFoundPage.jsx    # 404 page
│   ├── hooks/
│   │   ├── useDebounce.js      # Debounce hook
│   │   └── useWatchlist.js     # Watchlist state + localStorage
│   ├── services/
│   │   └── api.js              # All OMDb API calls
│   ├── utils/
│   │   ├── helpers.js          # Utility functions
│   │   └── WatchlistContext.js # Global watchlist context
│   ├── App.js                  # Root app + routing
│   ├── index.js                # React entry point
│   └── index.css               # Global styles + Tailwind
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🔑 OMDb API Notes

- **Free tier**: 1,000 requests/day
- **Search endpoint**: `https://www.omdbapi.com/?s={query}&apikey={key}`
- **Details endpoint**: `https://www.omdbapi.com/?i={imdbID}&plot=full&apikey={key}`
- Since OMDb doesn't have a trending endpoint, trending/featured sections use curated IMDb IDs

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Tailwind CSS | Utility-first styling |
| OMDb API | Movie data source |
| localStorage | Watchlist persistence |

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `build/` folder, ready to deploy to Netlify, Vercel, or any static host.

---

## 🎨 Design Notes

- **Font**: Bebas Neue (display) + DM Sans (body)
- **Colors**: `#080808` background, `#f5c518` gold accent, `#e50914` red
- **Theme**: Cinematic dark with noise texture overlay
- **Animations**: Fade-in, slide-up, shimmer skeleton, card hover lift

---

Built with ❤️ using React + OMDb API
