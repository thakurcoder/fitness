# Gold's Gym — Fitness Club & Exercise Explorer

A modern React fitness exercise explorer built with Vite, Material UI, and React Router. Browse exercises by body part, search by name, target muscle, or equipment, and explore step-by-step form guides, video tutorials, and similar workouts.

## Features

- **Hero Landing & Smooth Navigation** between Home and Exercise Detail views
- **Live Search & Body Part Carousel** filtering across 10+ muscle/body-part categories
- **Exercise Cards & Pagination** with responsive grid layout
- **Exercise Detail Page** with muscle highlights, equipment & target badges, step-by-step instructions, YouTube video links, and similar-muscle / similar-equipment carousels
- **RapidAPI Support + Built-in Curated Library**: works immediately out-of-the-box with a curated 28-exercise dataset and SVG illustrations, or connects to live RapidAPI **ExerciseDB** and **YouTube Search & Download** APIs when configured

## Getting Started

```bash
npm install
npm run dev
```

### Optional: Live RapidAPI Integration

Copy `.env.example` to `.env` and add your RapidAPI key:

```env
VITE_RAPID_API_KEY=your_rapidapi_key_here
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run lint` — Run oxlint checks
- `npm run preview` — Preview the production build locally
