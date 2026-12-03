# Gold's Gym — Fitness Club & Exercise Explorer

A modern React fitness application for discovering exercises, filtering by target muscle and body part, reviewing step-by-step form guides, and watching workout tutorials. Inspired by the [JavaScript Mastery Fitness Exercises App](https://www.youtube.com/watch?v=KBpoBc98BwM) and upgraded for Vite, Material UI, accessibility, and offline resilience.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables & RapidAPI Setup](#environment-variables--rapidapi-setup)
- [Available Scripts](#available-scripts)
- [Architecture & Data Flow](#architecture--data-flow)
- [Accessibility & UX Highlights](#accessibility--ux-highlights)
- [Deployment](#deployment)

---

## Features

- **Hero Landing & Smooth Navigation**
  - Clean header navigation (`Home` and `Exercises` section anchor) with clear active-page state (`aria-current="page"`).
  - Editorial hero banner with quick-scroll `"Explore Exercises"` call to action.
- **Instant Search & Body Part Filtering**
  - Search across exercise **names**, **target muscles**, **body parts**, and **equipment** (e.g., `squat`, `pectorals`, `dumbbell`).
  - Horizontal scroll-snapping carousel covering 11 categories: `all`, `back`, `cardio`, `chest`, `lower arms`, `lower legs`, `neck`, `shoulders`, `upper arms`, `upper legs`, and `waist`.
- **Responsive Exercise Grid & Pagination**
  - Multi-column responsive CSS Grid displaying 9 exercises per page with MUI pagination, live result counts, and one-click filter reset.
- **Exercise Detail View (`/exercise/:id`)**
  - Visual demonstration (live animated GIF from RapidAPI ExerciseDB when configured, or custom anatomical muscle-focus SVG illustration offline).
  - Body Part, Target Muscle, and Equipment badges plus secondary muscle chips.
  - Step-by-step form guide instructions.
  - Related YouTube exercise tutorial cards (`ExerciseVideos`).
  - Two horizontal carousels for **Similar Target Muscle** and **Similar Equipment** exercises.
- **Works Out of the Box (Curated Library + Live API Fallback)**
  - Includes a built-in curated library of **28 exercises** across all body parts so the app works immediately without API keys, and automatically switches to live RapidAPI data when `VITE_RAPID_API_KEY` is provided.

---

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** React Router (`react-router-dom` v7)
- **UI & Styling:** Material UI (`@mui/material`), Emotion, custom CSS (`App.css`), `Josefin Sans` typography
- **APIs (Optional Live Mode):**
  - [ExerciseDB API](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb) via RapidAPI
  - [YouTube Search and Download API](https://rapidapi.com/h0p3rwe/api/youtube-search-and-download) via RapidAPI
- **Linting:** `oxlint`

---

## Project Structure

```text
.
├── .env.example                 # Template for RapidAPI environment variable
├── .gitignore                   # Ignores node_modules, dist, .env, local files
├── index.html                   # App entry HTML & Google Fonts (Josefin Sans)
├── package.json                 # Dependencies and npm scripts
├── vite.config.js               # Vite bundler configuration
└── src/
    ├── App.css                  # Layout, carousel scroll-snap, responsive & focus styles
    ├── App.jsx                  # ThemeProvider, Router, and main routes (/ and /exercise/:id)
    ├── index.css                # Base CSS entry
    ├── main.jsx                 # React root mount
    ├── assets/
    │   └── images/
    │       └── banner.jpg       # Hero banner photograph
    ├── components/
    │   ├── BodyPart.jsx             # Interactive body part category card
    │   ├── Detail.jsx               # Exercise overview, muscle chips, and form guide
    │   ├── ExerciseCard.jsx         # Summary card linking to /exercise/:id
    │   ├── ExerciseIllustration.jsx # Live GIF renderer with anatomical SVG fallback
    │   ├── ExerciseVideos.jsx       # YouTube tutorial cards grid
    │   ├── Exercises.jsx            # Paginated exercise grid & empty/filter states
    │   ├── Footer.jsx               # Application footer
    │   ├── HeroBanner.jsx           # Hero section and CTA
    │   ├── HorizontalScrollbar.jsx  # Scroll-snap carousel with prev/next controls
    │   ├── Icons.jsx                # Custom SVG brand, category, arrow, and badge icons
    │   ├── Loader.jsx               # Loading indicator
    │   ├── Navbar.jsx               # Top navigation bar
    │   ├── SearchExercises.jsx      # Search form & body part filter bar
    │   └── SimilarExercises.jsx     # Target-muscle and equipment carousels
    ├── data/
    │   └── mockExercises.js         # Built-in 28-exercise dataset & tutorial fallbacks
    ├── pages/
    │   ├── ExerciseDetail.jsx       # Detail route container (/exercise/:id)
    │   └── Home.jsx                 # Home route container (/)
    └── utils/
        └── fetchData.js             # RapidAPI fetch helpers, v1/v2 normalizer, and fallbacks
```

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` (tested on `v22.20.0`)
- **npm** `v9+`

### Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/thakurcoder/fitness.git
   cd fitness
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173/` in your browser.

---

## Environment Variables & RapidAPI Setup

The app works immediately using its built-in exercise library. To pull the full live catalog (1,300+ exercises with animated GIFs and live YouTube search results):

1. Create a `.env` file from the example template:

   ```bash
   cp .env.example .env
   ```

2. Subscribe to **ExerciseDB** and **YouTube Search and Download** on [RapidAPI](https://rapidapi.com/) and set your key in `.env`:

   ```env
   VITE_RAPID_API_KEY=your_rapidapi_key_here
   ```

3. Restart `npm run dev` so Vite loads the updated environment variable.

> **Note:** `.env` is listed in `.gitignore` so your API key is never committed to Git.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server at `http://localhost:5173/` |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run lint` | Runs `oxlint` across the codebase |
| `npm run preview` | Serves the production `dist/` build locally for verification |

---

## Architecture & Data Flow

- **State Management:** `Home.jsx` holds the active `exercises` list, selected `bodyPart`, `searchQuery`, and `currentPage`, keeping category filtering and keyword search synchronized.
- **API Normalization (`src/utils/fetchData.js`):** Normalizes both ExerciseDB v1 (`id`, `bodyPart`, `target`, `equipment`, `gifUrl`) and v2 (`exerciseId`, `bodyParts`, `targetMuscles`, `equipments`, `gifUrl`) payloads into a single consistent shape, with automatic fallback to `MOCK_EXERCISES` if no key is configured or a request fails.
- **Resilient Media (`src/components/ExerciseIllustration.jsx`):** Renders the remote `gifUrl` when available and falls back cleanly to a custom SVG muscle-highlight illustration on error or in offline mode—preventing broken image placeholders.

---

## Accessibility & UX Highlights

- **Carousel Navigation:** Uses native horizontal overflow with `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain`, `scrollend` (with debounced `scroll` fallback), keyboard-accessible `<button>` controls, focus redirection when boundary buttons disable, and polite `aria-live` updates.
- **IME-Safe Search:** Wraps search in a semantic `<form>` with an associated `<label>` and guards `Enter` keydown against `isComposing` and `keyCode === 229` for CJK/IME input methods.
- **Reduced Motion & Contrast:** Respects `prefers-reduced-motion: reduce`, maintains visible `:focus-visible` outlines, and uses non-color-only active link indicators.

---

## Deployment

You can deploy the static `dist/` output to **Vercel**, **Netlify**, or **GitHub Pages**:

1. Set the build command to `npm run build` and output directory to `dist`.
2. *(Optional)* Add `VITE_RAPID_API_KEY` in your hosting provider's environment variable settings for live API mode.
3. For client-side routing (`/exercise/:id`), configure SPA fallback rewrites to `index.html`.
