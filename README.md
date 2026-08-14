# Weether

A premium weather dashboard with real-time conditions, hourly forecasts, 7-day outlook, and animated weather visuals. Built with vanilla JavaScript (ES modules) and Vite.

## Features

- **Current conditions** — temperature, humidity, wind, UV index, precipitation, pressure, sunrise/sunset
- **Hourly forecast** — 24-hour slider with an animated canvas temperature-trend chart
- **7-day forecast** — daily high/low with visual temperature range bars
- **City search** — autocomplete with geocoding
- **Saved locations** — pin favorites (persisted in `localStorage`)
- **Geolocation** — auto-detect your current location with reverse geocoding
- **°C / °F toggle** — preference persisted in `localStorage`
- **Dynamic themes** — background gradients and animated particles (rain, snow, stars, lightning) match the current weather

## Tech Stack

- Vanilla JavaScript (ES modules)
- [Vite](https://vitejs.dev/) build tool
- [Open-Meteo](https://open-meteo.com/) — weather & geocoding APIs (free, no API key required)
- [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) — reverse geocoding
- Canvas 2D — custom temperature trend chart

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm (ships with Node.js)

### Installation

```bash
# Install dependencies
npm install

# Start the dev server (opens http://localhost:3000)
npm run dev
```

### Production Build

```bash
# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```
weether/
├── index.html          # Main app markup
├── index.css           # Design system, themes, and animations
├── vite.config.js      # Vite configuration
└── src/
    ├── main.js         # App state, events, geolocation, favorites
    ├── api.js          # Open-Meteo & Nominatim API wrappers
    ├── dom.js          # UI rendering, SVG weather icons, themes
    └── chart.js        # Canvas temperature trend chart
```

## Privacy

- No API keys required — all APIs are free and open
- No tracking or analytics
- Favorites and unit preference are stored locally in your browser (`localStorage`)

## Deploying to GitHub Pages

This repo includes a [GitHub Actions workflow](.github/workflows/deploy.yml) that builds the site and publishes it to GitHub Pages automatically on every push to `main`.

### One-time setup (in GitHub)

1. Push your code to a new repository on GitHub.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` now builds and deploys automatically.

Your site will be live at `https://<username>.github.io/<repo-name>/`.

The `base: './'` setting in `vite.config.js` ensures asset paths work when the site is served from the repo subpath.

### Deploy manually

From the **Actions** tab in your repository, open the **Deploy to GitHub Pages** workflow and click **Run workflow**.

## License

[MIT](LICENSE)
