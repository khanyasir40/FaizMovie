# Frontend and Backend Files – Movie Recommendation App

## Backend (Node.js / Express)

**Root folder:** `Faiz-movie-main` (everything **except** the `client` folder)

| Type | Path | Description |
|------|------|-------------|
| **Entry** | `server.js` | Main server; starts Express, connects MongoDB, mounts routes |
| **Config** | `.env` | Environment variables (MONGO_URI, JWT_SECRET, TMDB_API_KEY, PORT) |
| **Setup** | `setup-admin.js` | Script to create default admin in MongoDB |

### Backend – Routes (`routes/`)

| File | API prefix | Purpose |
|------|------------|---------|
| `routes/api/auth.js` | `/api/auth` | User login, get current user |
| `routes/api/users.js` | `/api/users` | Register, favorites, watchlist, ratings |
| `routes/api/movies.js` | `/api/movies` | Movie list, search, details (uses TMDB) |
| `routes/api/recommendations.js` | `/api/recommendations` | Recommendations |
| `routes/admin/auth.js` | `/api/admin/auth` | Admin login/register |
| `routes/admin/dashboard.js` | `/api/admin/dashboard` | Admin dashboard |
| `routes/admin/users.js` | `/api/admin/users` | Admin user management |

### Backend – Models (`models/`)

| File | Purpose |
|------|---------|
| `models/User.js` | User schema (email, password, favorites, watchlist, ratings) |
| `models/admin/Admin.js` | Admin schema |
| `models/admin/Analytics.js` | Analytics (if used) |

### Backend – Middleware (`middleware/`)

| File | Purpose |
|------|---------|
| `middleware/auth.js` | Protects routes; validates JWT for users |
| `middleware/admin/auth.js` | Protects admin routes; validates admin JWT |

---

## Frontend (React)

**Root folder:** `Faiz-movie-main/client/`

| Type | Path | Description |
|------|------|-------------|
| **Entry** | `client/src/index.js` | React app entry; renders `<App />` |
| **App** | `client/src/App.js` | Root component; routing and layout |
| **Styles** | `client/src/index.css` | Global CSS |
| **Theme** | `client/src/theme.js` | MUI theme (dark/light, colors) |

### Frontend – Pages (`client/src/pages/`)

| File | Route / Purpose |
|------|------------------|
| `Home.js` | Home; trending, popular, top rated, etc. |
| `Search.js` | Search movies |
| `MovieDetails.js` | Single movie page |
| `Login.js` | User login |
| `Register.js` | User sign up |
| `Profile.js` | User profile |
| `MyCollection.js` | Favorites, watchlist, rated |
| `NotFound.js` | 404 page |
| `admin/AdminLogin.js` | Admin login |
| `admin/AdminDashboard.js` | Admin dashboard |
| `admin/AdminUsers.js` | Admin user list |

### Frontend – Components (`client/src/components/`)

| Folder/File | Purpose |
|-------------|---------|
| `layout/Navbar.js` | Main navigation |
| `layout/Footer.js` | Footer |
| `layout/Layout.js` | Page layout wrapper |
| `movies/MovieCard.js` | Movie card (favorite, watchlist, rate) |
| `movies/MovieList.js` | List of movies |
| `movies/MovieSlider.js` | Slider/carousel |
| `movies/LazyCardMedia.js` | Lazy-load poster |
| `movies/RatingComponent.js` | Rating UI |
| `routing/PrivateRoute.js` | Protects user-only routes |
| `admin/AdminPrivateRoute.js` | Protects admin routes |
| `admin/AdminNavbar.js` | Admin nav |
| `IntroPopup.js` | Intro/welcome popup |
| `NotificationSystem.js` | Notifications |
| `LoadingOverlay.js` | Loading state |
| `MovieAnalytics.js` | Analytics view |

### Frontend – Context & Services

| File | Purpose |
|------|---------|
| `client/src/context/AuthContext.js` | User auth state, login, register, favorites, watchlist, ratings |
| `client/src/context/admin/AdminContext.js` | Admin auth state |
| `client/src/services/movieService.js` | API calls for movies (get by ID, search, categories, genres) |

---

## Quick reference

- **Backend:** `Faiz-movie-main/` (server.js, routes/, models/, middleware/, .env).
- **Frontend:** `Faiz-movie-main/client/` (React app in `client/src/`).
- **Run backend:** From `Faiz-movie-main`: `npm start` or `npm run server`.
- **Run frontend:** From `Faiz-movie-main`: `npm run client` or `cd client && npm start`.
- **Run both:** From `Faiz-movie-main`: `npm run dev`.
