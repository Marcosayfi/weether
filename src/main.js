/**
 * Weether - Main Application Coordinator
 * Binds DOM events, handles state, cookies/localStorage, geolocation, and API triggers.
 */

import { fetchCitySuggestions, fetchWeatherData, reverseGeocode } from './api.js';
import { updateWeatherUI, renderSuggestions, renderFavorites } from './dom.js';

// --- Application State ---
let state = {
  activeLocation: null, // { name, country, admin1, lat, lon }
  isCelsius: true,
  favorites: [], // Array of locations
};

// Default fallback city if location permission is denied
const DEFAULT_CITY = {
  name: 'New York',
  country: 'United States',
  admin1: 'New York',
  lat: 40.7128,
  lon: -74.0060,
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  initEventListeners();
  
  // Try loading active location
  if (state.activeLocation) {
    loadLocationWeather(state.activeLocation);
  } else if (state.favorites.length > 0) {
    loadLocationWeather(state.favorites[0]);
  } else {
    // Attempt geolocation, fallback to Default City on failure
    getCurrentLocation(
      (loc) => loadLocationWeather(loc),
      () => loadLocationWeather(DEFAULT_CITY)
    );
  }

  // Load weather preview temps for sidebar favorites list
  fetchFavoritesPreviewTemps();
});

// --- Settings & Persistence ---
function loadSettings() {
  const savedUnit = localStorage.getItem('weether_unit');
  state.isCelsius = savedUnit !== 'F'; // Default true (Celsius)
  
  // Update unit switcher UI state
  updateUnitButtonsUI();

  const savedFavs = localStorage.getItem('weether_favorites');
  try {
    state.favorites = savedFavs ? JSON.parse(savedFavs) : [];
  } catch (e) {
    state.favorites = [];
  }

  const savedActive = localStorage.getItem('weether_active');
  try {
    state.activeLocation = savedActive ? JSON.parse(savedActive) : null;
  } catch (e) {
    state.activeLocation = null;
  }
}

function saveFavorites() {
  localStorage.setItem('weether_favorites', JSON.stringify(state.favorites));
}

function saveActiveLocation() {
  localStorage.setItem('weether_active', JSON.stringify(state.activeLocation));
}

// --- Weather Fetch & Loader ---
async function loadLocationWeather(location) {
  state.activeLocation = location;
  saveActiveLocation();

  // Show loading spinner
  document.getElementById('current-loading').style.display = 'flex';
  document.querySelector('.current-weather-details').style.display = 'none';

  try {
    const weatherData = await fetchWeatherData(location.lat, location.lon);
    
    // Check if current location is in favorites
    const isFav = state.favorites.some(
      (item) => Math.abs(item.lat - location.lat) < 0.01 && Math.abs(item.lon - location.lon) < 0.01
    );

    // Update main UI components
    const locationFullName = location.country 
      ? `${location.name}, ${location.country}` 
      : location.name;
      
    updateWeatherUI(weatherData, locationFullName, state.isCelsius, isFav);
    
    // Render side favorites list
    const activeFav = state.favorites.find(
      (item) => Math.abs(item.lat - location.lat) < 0.01 && Math.abs(item.lon - location.lon) < 0.01
    );
    renderFavoritesList(activeFav ? activeFav.id : null);
  } catch (error) {
    console.error('Failed to load weather data:', error);
    alert('Failed to load weather data. Please check your network connection.');
    document.getElementById('current-loading').style.display = 'none';
  }
}

// --- Geolocation Service ---
function getCurrentLocation(onSuccess, onError) {
  if (!navigator.geolocation) {
    onError();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      
      try {
        const details = await reverseGeocode(lat, lon);
        const resolvedLocation = {
          name: details.name,
          country: details.country,
          admin1: details.admin1,
          lat,
          lon
        };
        onSuccess(resolvedLocation);
      } catch (err) {
        console.error('Reverse geocode error:', err);
        // Fallback info
        onSuccess({
          name: 'Your Location',
          country: '',
          admin1: '',
          lat,
          lon
        });
      }
    },
    (error) => {
      console.warn('Geolocation error code:', error.code);
      onError();
    },
    { timeout: 8000 }
  );
}

// --- Favorites Helpers ---
function renderFavoritesList(activeId) {
  renderFavorites(
    state.favorites,
    activeId,
    // On Click Favourite
    (selectedFav) => {
      loadLocationWeather(selectedFav);
    },
    // On Delete Favourite
    (idToDelete) => {
      state.favorites = state.favorites.filter(item => item.id !== idToDelete);
      saveFavorites();
      
      // Check if deleted is the active location
      const isActiveDeleted = state.activeLocation && !state.favorites.some(
        (item) => Math.abs(item.lat - state.activeLocation.lat) < 0.01 && Math.abs(item.lon - state.activeLocation.lon) < 0.01
      );
      
      const activeFav = state.activeLocation ? state.favorites.find(
        (item) => Math.abs(item.lat - state.activeLocation.lat) < 0.01 && Math.abs(item.lon - state.activeLocation.lon) < 0.01
      ) : null;
      
      renderFavoritesList(activeFav ? activeFav.id : null);
      
      // Update heart button on card if active is deleted
      if (isActiveDeleted) {
        document.getElementById('save-location-btn').classList.remove('active');
      }
    }
  );
  fetchFavoritesPreviewTemps();
}

/**
 * Async retrieves current temperatures for the sidebar favorites
 */
async function fetchFavoritesPreviewTemps() {
  state.favorites.forEach(async (fav) => {
    try {
      const data = await fetchWeatherData(fav.lat, fav.lon);
      const rawTemp = data.current.temperature_2m;
      const displayTemp = state.isCelsius ? rawTemp : (rawTemp * 9/5) + 32;
      const el = document.getElementById(`fav-temp-${fav.id}`);
      if (el) {
        el.textContent = `${Math.round(displayTemp)}°`;
      }
    } catch (e) {
      console.warn(`Could not preview temperature for ${fav.name}:`, e);
    }
  });
}

// --- Event Listeners Binder ---
function initEventListeners() {
  // Unit Toggles
  const cBtn = document.getElementById('unit-c-btn');
  const fBtn = document.getElementById('unit-f-btn');
  
  cBtn.addEventListener('click', () => {
    if (!state.isCelsius) {
      state.isCelsius = true;
      localStorage.setItem('weether_unit', 'C');
      updateUnitButtonsUI();
      if (state.activeLocation) loadLocationWeather(state.activeLocation);
    }
  });

  fBtn.addEventListener('click', () => {
    if (state.isCelsius) {
      state.isCelsius = false;
      localStorage.setItem('weether_unit', 'F');
      updateUnitButtonsUI();
      if (state.activeLocation) loadLocationWeather(state.activeLocation);
    }
  });

  // Favorite Heart Toggle Button
  const favBtn = document.getElementById('save-location-btn');
  favBtn.addEventListener('click', () => {
    if (!state.activeLocation) return;
    
    const loc = state.activeLocation;
    const isFavIndex = state.favorites.findIndex(
      (item) => Math.abs(item.lat - loc.lat) < 0.01 && Math.abs(item.lon - loc.lon) < 0.01
    );

    if (isFavIndex !== -1) {
      // Remove from favorites
      state.favorites.splice(isFavIndex, 1);
      favBtn.classList.remove('active');
    } else {
      // Add to favorites
      const uniqueId = `fav-${Date.now()}`;
      state.favorites.push({
        id: uniqueId,
        name: loc.name,
        country: loc.country,
        admin1: loc.admin1,
        lat: loc.lat,
        lon: loc.lon
      });
      favBtn.classList.add('active');
    }
    
    saveFavorites();
    renderFavoritesList(loc.id || null);
  });

  // Geolocation button click
  const geoBtn = document.getElementById('geo-btn');
  geoBtn.addEventListener('click', () => {
    getCurrentLocation(
      (loc) => loadLocationWeather(loc),
      () => alert('Unable to retrieve your current location. Please check your browser location permissions.')
    );
  });

  // Search input autocomplete handler
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  let debounceTimeout;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    
    if (query.trim().length > 0) {
      clearSearchBtn.style.display = 'flex';
    } else {
      clearSearchBtn.style.display = 'none';
      renderSuggestions([], null);
    }

    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
      if (query.trim().length >= 2) {
        const results = await fetchCitySuggestions(query);
        // Normalize results
        const suggestions = results.map(item => ({
          name: item.name,
          country: item.country,
          admin1: item.admin1,
          lat: item.latitude,
          lon: item.longitude
        }));
        renderSuggestions(suggestions, (selected) => {
          loadLocationWeather(selected);
        });
      }
    }, 300);
  });

  // Clear search input
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    renderSuggestions([], null);
    searchInput.focus();
  });

  // Close search suggestions when clicking outside
  document.addEventListener('click', (e) => {
    const searchWrapper = document.querySelector('.search-container');
    if (!searchWrapper.contains(e.target)) {
      renderSuggestions([], null);
    }
  });

  // Redraw temperature curve chart on screen resize
  window.addEventListener('resize', () => {
    if (state.activeLocation) {
      // Re-trigger visual layout draws
      const canvas = document.getElementById('temp-trend-chart');
      if (canvas && canvas.offsetParent !== null) {
        // Redraw only if element is visible
        loadLocationWeather(state.activeLocation);
      }
    }
  });
}

function updateUnitButtonsUI() {
  const cBtn = document.getElementById('unit-c-btn');
  const fBtn = document.getElementById('unit-f-btn');
  if (state.isCelsius) {
    cBtn.classList.add('active');
    fBtn.classList.remove('active');
  } else {
    fBtn.classList.add('active');
    cBtn.classList.remove('active');
  }
}
