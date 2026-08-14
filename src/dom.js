/**
 * Weether - DOM Manipulation & Rendering Module
 * Coordinates UI updates, background animations, and custom animated SVG icon rendering.
 */

import { drawTemperatureChart } from './chart.js';

// WMO Weather Code Mapping Table
// Returns: { text: string, theme: string, iconType: string }
export function getWeatherConfig(code, isDay = 1) {
  const isNight = isDay === 0;
  
  // WMO Code references: https://open-meteo.com/en/docs
  switch (code) {
    case 0: // Clear sky
      return {
        text: 'Clear Sky',
        theme: isNight ? 'weather-clear-night' : 'weather-clear-day',
        iconType: isNight ? 'clear-night' : 'clear-day'
      };
    case 1: // Mainly clear
    case 2: // Partly cloudy
      return {
        text: 'Partly Cloudy',
        theme: isNight ? 'weather-clear-night' : 'weather-clear-day',
        iconType: isNight ? 'partly-cloudy-night' : 'partly-cloudy-day'
      };
    case 3: // Overcast
      return {
        text: 'Cloudy',
        theme: 'weather-cloudy',
        iconType: 'cloudy'
      };
    case 45: // Fog
    case 48: // Depositing rime fog
      return {
        text: 'Foggy',
        theme: 'weather-foggy',
        iconType: 'foggy'
      };
    case 51: // Drizzle: Light
    case 53: // Drizzle: Moderate
    case 55: // Drizzle: Dense
      return {
        text: 'Drizzle',
        theme: 'weather-rainy',
        iconType: 'drizzle'
      };
    case 56: // Freezing Drizzle: Light
    case 57: // Freezing Drizzle: Dense
      return {
        text: 'Freezing Drizzle',
        theme: 'weather-snowy',
        iconType: 'snowy'
      };
    case 61: // Rain: Slight
    case 63: // Rain: Moderate
    case 65: // Rain: Heavy
      return {
        text: 'Rainy',
        theme: 'weather-rainy',
        iconType: 'rainy'
      };
    case 66: // Freezing Rain: Light
    case 67: // Freezing Rain: Heavy
      return {
        text: 'Freezing Rain',
        theme: 'weather-snowy',
        iconType: 'snowy'
      };
    case 71: // Snow fall: Slight
    case 73: // Snow fall: Moderate
    case 75: // Snow fall: Heavy
    case 77: // Snow grains
      return {
        text: 'Snowy',
        theme: 'weather-snowy',
        iconType: 'snowy'
      };
    case 80: // Rain showers: Slight
    case 81: // Rain showers: Moderate
    case 82: // Rain showers: Violent
      return {
        text: 'Rain Showers',
        theme: 'weather-rainy',
        iconType: 'rainy'
      };
    case 85: // Snow showers: Slight
    case 86: // Snow showers: Heavy
      return {
        text: 'Snow Showers',
        theme: 'weather-snowy',
        iconType: 'snowy'
      };
    case 95: // Thunderstorm: Slight or moderate
    case 96: // Thunderstorm with slight hail
    case 99: // Thunderstorm with heavy hail
      return {
        text: 'Thunderstorm',
        theme: 'weather-stormy',
        iconType: 'stormy'
      };
    default:
      return {
        text: 'Unknown',
        theme: 'weather-clear-day',
        iconType: 'clear-day'
      };
  }
}

/**
 * Returns raw, inline, animated SVGs according to code type.
 * Animated through CSS classes defined in index.css.
 */
export function getWeatherIconSVG(iconType, isHero = false) {
  const size = isHero ? '100%' : '100%';
  const viewbox = '0 0 64 64';
  
  // Custom templates with internal animated CSS keyframes
  switch (iconType) {
    case 'clear-day':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <g class="pulse-rays">
            <circle cx="32" cy="32" r="14" fill="none" stroke="var(--theme-accent)" stroke-width="2" stroke-dasharray="4 3" class="spin-slow" />
            <line x1="32" y1="6" x2="32" y2="12" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="32" y1="52" x2="32" y2="58" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="6" y1="32" x2="12" y2="32" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="52" y1="32" x2="58" y2="32" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="14" y1="14" x2="19" y2="19" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="45" y1="45" x2="50" y2="50" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="14" y1="45" x2="19" y2="40" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
            <line x1="45" y1="14" x2="40" y2="19" stroke="var(--theme-accent)" stroke-width="3" stroke-linecap="round" />
          </g>
          <circle cx="32" cy="32" r="10" fill="var(--theme-accent)" />
        </svg>
      `;
      
    case 'clear-night':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <!-- Crescent Moon -->
          <path d="M42 38c-8.8 0-16-7.2-16-16 0-3.3 1-6.4 2.8-9-7.5 1.5-12.8 8.2-12.8 16 0 9.4 7.6 17 17 17 6.4 0 12-3.5 15-8.8-.3 0-.6.8-1 1z" fill="var(--theme-accent)" />
          <!-- Twinkling stars -->
          <path d="M46 14l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="#fff" class="twinkle-star" style="animation-delay: 0.2s;" />
          <path d="M18 10l0.8 2 2 0.8-2 0.8-0.8 2-0.8-2-2-0.8 2-0.8z" fill="#fff" class="twinkle-star" style="animation-delay: 0.9s;" />
          <path d="M16 42l0.8 2 2 0.8-2 0.8-0.8 2-0.8-2-2-0.8 2-0.8z" fill="#fff" class="twinkle-star" style="animation-delay: 1.5s;" />
        </svg>
      `;
      
    case 'partly-cloudy-day':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <g class="pulse-rays">
            <circle cx="24" cy="24" r="8" fill="var(--theme-accent)" />
            <line x1="24" y1="4" x2="24" y2="10" stroke="var(--theme-accent)" stroke-width="2" />
            <line x1="24" y1="38" x2="24" y2="44" stroke="var(--theme-accent)" stroke-width="2" />
            <line x1="4" y1="24" x2="10" y2="24" stroke="var(--theme-accent)" stroke-width="2" />
            <line x1="38" y1="24" x2="44" y2="24" stroke="var(--theme-accent)" stroke-width="2" />
          </g>
          <path d="M46 36a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 39a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" class="float-cloud" />
        </svg>
      `;
      
    case 'partly-cloudy-night':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M30 26c-5 0-9-4-9-9 0-1.8.5-3.6 1.5-5-4 1-7.5 4.5-7.5 9 0 5.5 4.5 10 10 10 3.6 0 6.8-2 8.2-5-.6.2-1.3.4-1.9.4z" fill="var(--theme-accent)" />
          <path d="M46 36a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 39a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="rgba(240, 240, 240, 0.9)" stroke="#cbd5e1" stroke-width="1" class="float-cloud" />
        </svg>
      `;
      
    case 'cloudy':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <!-- Rear Cloud -->
          <path d="M30 30a7 7 0 0 0-7-7 7 7 0 0 0-7.7 5.7A4.8 4.8 0 0 0 11 32.5a4.8 4.8 0 0 0 4.8 4.8h14.2A5.2 5.2 0 0 0 30 30z" fill="rgba(200, 215, 230, 0.5)" class="float-cloud" style="animation-delay: -1s;" />
          <!-- Front Cloud -->
          <path d="M50 36a9 9 0 0 0-9-9 9 9 0 0 0-9.9 7.3A5.5 5.5 0 0 0 26 39a5.5 5.5 0 0 0 5.5 5.5H50a6.5 6.5 0 0 0 0-13z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1" class="float-cloud" />
        </svg>
      `;
      
    case 'foggy':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M46 32a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 35a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="rgba(255, 255, 255, 0.6)" class="float-cloud" />
          <!-- Fog lines -->
          <line x1="12" y1="44" x2="52" y2="44" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" class="float-cloud" style="animation-delay: 0.5s;" />
          <line x1="16" y1="50" x2="48" y2="50" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" class="float-cloud" style="animation-delay: 1s;" />
        </svg>
      `;
      
    case 'drizzle':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M46 30a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 33a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="#cbd5e1" class="float-cloud" />
          <!-- Fine rain drops -->
          <line x1="28" y1="44" x2="26" y2="49" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.1s;" />
          <line x1="36" y1="44" x2="34" y2="49" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.5s;" />
          <line x1="44" y1="44" x2="42" y2="49" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.9s;" />
        </svg>
      `;
      
    case 'rainy':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M46 30a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 33a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="#94a3b8" class="float-cloud" />
          <!-- Heavy drops -->
          <line x1="28" y1="44" x2="25" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.1s;" />
          <line x1="36" y1="44" x2="33" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.4s;" />
          <line x1="44" y1="44" x2="41" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.7s;" />
        </svg>
      `;
      
    case 'stormy':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M46 30a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 33a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="#475569" class="float-cloud" />
          <!-- Rain -->
          <line x1="28" y1="44" x2="25" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.2s;" />
          <line x1="42" y1="44" x2="39" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="drip-rain" style="animation-delay: 0.6s;" />
          <!-- Lightning Bolt -->
          <polygon points="35,42 30,50 34,50 31,58 39,48 35,48" fill="#ffd166" class="flash-bolt" />
        </svg>
      `;
      
    case 'snowy':
      return `
        <svg viewBox="${viewbox}" width="${size}" height="${size}">
          <path d="M46 30a8 8 0 0 0-8-8 8 8 0 0 0-8.8 6.5A5.5 5.5 0 0 0 25 33a5.5 5.5 0 0 0 5.5 5.5h15.5a6 6 0 0 0 0-12z" fill="#cbd5e1" class="float-cloud" />
          <!-- Snowflakes -->
          <circle cx="28" cy="46" r="2.2" fill="#fff" class="drift-snow" style="animation-delay: 0.2s;" />
          <circle cx="36" cy="48" r="1.8" fill="#fff" class="drift-snow" style="animation-delay: 0.6s;" />
          <circle cx="44" cy="45" r="2" fill="#fff" class="drift-snow" style="animation-delay: 1.1s;" />
        </svg>
      `;
      
    default:
      return getWeatherIconSVG('clear-day', isHero);
  }
}

/**
 * Renders backdrop animations (particle systems: stars, rain, snowflakes) in the body container.
 */
function renderBackgroundEffects(theme) {
  const container = document.getElementById('bg-effects');
  if (!container) return;

  // Clear existing particles
  container.innerHTML = '';

  if (theme === 'weather-rainy' || theme === 'weather-stormy') {
    // Generate rain particles
    const rainCount = 40;
    for (let i = 0; i < rainCount; i++) {
      const drop = document.createElement('div');
      drop.classList.add('raindrop');
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.top = `-${Math.random() * 20}px`;
      drop.style.animationDuration = `${0.6 + Math.random() * 0.4}s`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      container.appendChild(drop);
    }
  } else if (theme === 'weather-snowy') {
    // Generate snow particles
    const snowCount = 30;
    for (let i = 0; i < snowCount; i++) {
      const snowflake = document.createElement('div');
      snowflake.classList.add('snowflake');
      snowflake.style.left = `${Math.random() * 100}%`;
      snowflake.style.top = `-${Math.random() * 20}px`;
      const size = `${3 + Math.random() * 5}px`;
      snowflake.style.width = size;
      snowflake.style.height = size;
      snowflake.style.animationDuration = `${3 + Math.random() * 4}s`;
      snowflake.style.animationDelay = `${Math.random() * 4}s`;
      container.appendChild(snowflake);
    }
  } else if (theme === 'weather-clear-night') {
    // Generate starry sky
    const starCount = 50;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      const delay = `${Math.random() * 5}s`;
      const duration = `${1.5 + Math.random() * 3}s`;
      star.style.animationDelay = delay;
      star.style.animationDuration = duration;
      container.appendChild(star);
    }
  }
}

/**
 * Translates wind direction in degrees to compass letters
 */
function getWindDirection(deg) {
  const index = Math.floor(((deg + 11.25) % 360) / 22.5);
  const compass = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return compass[index] || 'N';
}

/**
 * Translates UV Index values to safety levels
 */
function getUVLevel(uv) {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}

/**
 * Formats ISO timestamps to standard clock time
 */
function formatTime(isoStr) {
  if (!isoStr) return '--:--';
  const date = new Date(isoStr);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

/**
 * Main DOM updates binder
 */
export function updateWeatherUI(data, locationName, isCelsius, isFavorite) {
  // Hide loading, show details card
  document.getElementById('current-loading').style.display = 'none';
  const detailsEl = document.querySelector('.current-weather-details');
  detailsEl.style.display = 'block';

  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;
  const isDay = current.is_day;
  const weatherCode = current.weather_code;

  // Retrieve theme variables mapping
  const config = getWeatherConfig(weatherCode, isDay);
  
  // 1. Update Body Theme Class
  // Remove existing weather themes
  document.body.className = '';
  document.body.classList.add(config.theme);

  // Trigger background canvas particles
  renderBackgroundEffects(config.theme);

  // 2. Set Current Overview Card Info
  document.getElementById('city-name').textContent = locationName;
  
  const today = new Date();
  const dateOptions = { weekday: 'long', month: 'short', day: 'numeric' };
  document.getElementById('current-date').textContent = today.toLocaleDateString('en-US', dateOptions);

  // Favorites heart button toggle
  const favBtn = document.getElementById('save-location-btn');
  if (isFavorite) {
    favBtn.classList.add('active');
  } else {
    favBtn.classList.remove('active');
  }

  // Display temperature
  const currentTemp = isCelsius ? current.temperature_2m : (current.temperature_2m * 9/5) + 32;
  document.getElementById('current-temp').innerHTML = `${Math.round(currentTemp)}°`;
  
  // Display condition status text
  document.getElementById('weather-description').textContent = config.text;

  // Display Temp high/low range
  const tempMax = isCelsius ? daily.temperature_2m_max[0] : (daily.temperature_2m_max[0] * 9/5) + 32;
  const tempMin = isCelsius ? daily.temperature_2m_min[0] : (daily.temperature_2m_min[0] * 9/5) + 32;
  document.getElementById('temp-range').innerHTML = `H: ${Math.round(tempMax)}° &nbsp;L: ${Math.round(tempMin)}°`;

  // Display weather artwork icon
  const heroArtEl = document.getElementById('weather-hero-art');
  heroArtEl.innerHTML = getWeatherIconSVG(config.iconType, true);

  // 3. Update Highlights Panel details
  // Wind Speed & direction
  const windSpeedUnit = 'km/h';
  document.getElementById('highlight-wind').textContent = `${Math.round(current.wind_speed_10m)} ${windSpeedUnit}`;
  document.getElementById('highlight-wind-dir').textContent = `Direction: ${getWindDirection(current.wind_direction_10m)} (${current.wind_direction_10m}°)`;

  // Humidity
  document.getElementById('highlight-humidity').textContent = `${current.relative_humidity_2m}%`;
  document.getElementById('humidity-gauge-fill').style.width = `${current.relative_humidity_2m}%`;

  // UV Index
  const currentUV = daily.uv_index_max[0];
  document.getElementById('highlight-uv').textContent = currentUV.toFixed(1);
  document.getElementById('highlight-uv-desc').textContent = `${getUVLevel(currentUV)} exposure risk`;

  // Precipitation Probability
  const precipProb = daily.precipitation_probability_max[0];
  document.getElementById('highlight-precip').textContent = `${precipProb}%`;
  document.getElementById('highlight-precip-desc').textContent = `${current.precipitation > 0 ? 'Currently raining' : 'Chance of precipitation'}`;

  // Sunrise / Sunset
  document.getElementById('sunrise-time').textContent = formatTime(daily.sunrise[0]);
  document.getElementById('sunset-time').textContent = formatTime(daily.sunset[0]);

  // Barometric Pressure
  document.getElementById('highlight-pressure').textContent = `${Math.round(current.pressure_msl)} hPa`;
  // standard average is 1013.25 hPa
  const pressureVal = current.pressure_msl;
  let pressureDesc = 'Normal pressure';
  if (pressureVal < 1009) pressureDesc = 'Low pressure (Stormy)';
  else if (pressureVal > 1020) pressureDesc = 'High pressure (Fair)';
  document.getElementById('highlight-pressure-desc').textContent = pressureDesc;

  // 4. Render Hourly Forecast scroll listing
  const hourlyWrapper = document.getElementById('hourly-scroll-wrapper');
  hourlyWrapper.innerHTML = '';

  // Get index of the current hour
  const currentHourString = new Date().toISOString().substring(0, 13) + ':00';
  let startIndex = hourly.time.findIndex(t => t.startsWith(currentHourString));
  if (startIndex === -1) startIndex = 0; // Fallback if timezone discrepancy

  // Display 24 hourly metrics
  const hourlySubset = [];
  for (let i = startIndex; i < startIndex + 24 && i < hourly.time.length; i++) {
    const timeVal = new Date(hourly.time[i]);
    const displayHour = timeVal.toLocaleTimeString([], { hour: '2-digit', hour12: false }) + ':00';
    const rawTemp = hourly.temperature_2m[i];
    const itemTemp = isCelsius ? rawTemp : (rawTemp * 9/5) + 32;
    const itemCode = hourly.weather_code[i];
    
    // Determine isDay for that hour by checking if it falls between sunrise and sunset
    const isHourDay = timeVal.getHours() > 6 && timeVal.getHours() < 20 ? 1 : 0;
    const iconConfig = getWeatherConfig(itemCode, isHourDay);

    const hourlyEl = document.createElement('div');
    hourlyEl.classList.add('hourly-item');
    hourlyEl.innerHTML = `
      <span class="hourly-time">${displayHour}</span>
      <div class="hourly-icon">${getWeatherIconSVG(iconConfig.iconType)}</div>
      <span class="hourly-temp">${Math.round(itemTemp)}°</span>
    `;
    hourlyWrapper.appendChild(hourlyEl);

    // Keep data subset for chart rendering
    hourlySubset.push({
      time: displayHour,
      temp: itemTemp
    });
  }

  // 5. Draw Canvas temperature curve!
  const canvas = document.getElementById('temp-trend-chart');
  drawTemperatureChart(canvas, hourlySubset, isCelsius);

  // 6. Render 7-Day Forecast Grid
  const weeklyWrapper = document.getElementById('weekly-forecast-list');
  weeklyWrapper.innerHTML = '';

  // Find absolute max and min for temperature bar scaling across the week
  const allMaxs = daily.temperature_2m_max.map(t => isCelsius ? t : (t * 9/5) + 32);
  const allMins = daily.temperature_2m_min.map(t => isCelsius ? t : (t * 9/5) + 32);
  const absoluteMax = Math.max(...allMaxs);
  const absoluteMin = Math.min(...allMins);
  const absoluteRange = absoluteMax - absoluteMin || 1;

  for (let d = 0; d < 7 && d < daily.time.length; d++) {
    const dateVal = new Date(daily.time[d] + 'T00:00:00'); // avoid timezone offset issues
    let dayName = dateVal.toLocaleDateString('en-US', { weekday: 'short' });
    if (d === 0) dayName = 'Today';

    const maxT = isCelsius ? daily.temperature_2m_max[d] : (daily.temperature_2m_max[d] * 9/5) + 32;
    const minT = isCelsius ? daily.temperature_2m_min[d] : (daily.temperature_2m_min[d] * 9/5) + 32;
    const dailyCode = daily.weather_code[d];
    const dailyConfig = getWeatherConfig(dailyCode, 1); // always show day icon in list

    // Compute progress bar fill offset styles
    const leftOffset = ((minT - absoluteMin) / absoluteRange) * 100;
    const fillWidth = ((maxT - minT) / absoluteRange) * 100;

    const weeklyEl = document.createElement('div');
    weeklyEl.classList.add('weekly-item');
    weeklyEl.innerHTML = `
      <span class="weekly-day">${dayName}</span>
      <div class="weekly-icon">${getWeatherIconSVG(dailyConfig.iconType)}</div>
      <span class="weekly-desc">${dailyConfig.text}</span>
      <div class="weekly-temps-range">
        <span class="weekly-min-temp">${Math.round(minT)}°</span>
        <div class="weekly-temp-bar">
          <div class="weekly-temp-bar-fill" style="left: ${leftOffset}%; width: ${fillWidth}%;"></div>
        </div>
        <span class="weekly-max-temp">${Math.round(maxT)}°</span>
      </div>
    `;
    weeklyWrapper.appendChild(weeklyEl);
  }
}

/**
 * Renders results in autocomplete suggestions dropdown
 */
export function renderSuggestions(suggestions, onClickCallback) {
  const dropdown = document.getElementById('autocomplete-dropdown');
  const suggestionsList = document.getElementById('suggestions-list');

  suggestionsList.innerHTML = '';

  if (suggestions.length === 0) {
    dropdown.style.display = 'none';
    return;
  }

  suggestions.forEach((item) => {
    const itemEl = document.createElement('li');
    itemEl.classList.add('suggestion-item');
    
    const adminStr = [item.admin1, item.country].filter(Boolean).join(', ');
    
    itemEl.innerHTML = `
      <span class="suggestion-name">${item.name}</span>
      <span class="suggestion-admin">${adminStr}</span>
    `;

    itemEl.addEventListener('click', () => {
      onClickCallback(item);
      dropdown.style.display = 'none';
      document.getElementById('search-input').value = '';
      document.getElementById('clear-search-btn').style.display = 'none';
    });

    suggestionsList.appendChild(itemEl);
  });

  dropdown.style.display = 'block';
}

/**
 * Renders favorites list sidebar
 */
export function renderFavorites(favorites, activeId, onClickCallback, onDeleteCallback) {
  const favList = document.getElementById('favorites-list');
  favList.innerHTML = '';

  if (favorites.length === 0) {
    favList.innerHTML = '<li class="empty-favorites">No saved locations yet</li>';
    return;
  }

  favorites.forEach((item) => {
    const favEl = document.createElement('li');
    favEl.classList.add('favorite-item');
    if (activeId === item.id) {
      favEl.classList.add('active');
    }

    favEl.innerHTML = `
      <div class="fav-city-info">
        <span class="fav-city-name">${item.name}</span>
        <span class="fav-city-country">${item.country || ''}</span>
      </div>
      <div class="fav-city-weather">
        <span class="fav-temp" id="fav-temp-${item.id}">--°</span>
        <button class="delete-fav-btn" title="Remove from favorites">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    `;

    // Click on item selects the city
    favEl.addEventListener('click', (e) => {
      // Don't trigger search if user clicked delete button
      if (e.target.closest('.delete-fav-btn')) return;
      onClickCallback(item);
    });

    // Delete favorite event
    const deleteBtn = favEl.querySelector('.delete-fav-btn');
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onDeleteCallback(item.id);
    });

    favList.appendChild(favEl);
  });
}
