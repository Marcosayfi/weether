/**
 * Weether - API Services Wrapper
 * Interface for Open-Meteo Weather & Geocoding APIs
 */

const GEO_API_BASE = 'https://geocoding-api.open-meteo.com/v1';
const WEATHER_API_BASE = 'https://api.open-meteo.com/v1';

/**
 * Searches for locations matching the query.
 * @param {string} query The city search query
 * @returns {Promise<Array>} List of location objects
 */
export async function fetchCitySuggestions(query) {
  if (!query || query.trim().length < 2) return [];

  const url = `${GEO_API_BASE}/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Geocoding network response was not ok');
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching city suggestions:', error);
    return [];
  }
}

/**
 * Fetches current weather and forecast data for specific coordinates.
 * @param {number} lat Latitude
 * @param {number} lon Longitude
 * @returns {Promise<Object>} Weather details
 */
export async function fetchWeatherData(lat, lon) {
  const params = [
    `latitude=${lat}`,
    `longitude=${lon}`,
    'current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m',
    'hourly=temperature_2m,weather_code,precipitation_probability',
    'daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max',
    'timezone=auto'
  ].join('&');

  const url = `${WEATHER_API_BASE}/forecast?${params}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather API network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

/**
 * Uses reverse geocoding to resolve city names for coordinates (using Open-Meteo or fallback).
 * Since Open-Meteo doesn't have a free reverse-geocoding endpoint directly, we can use 
 * OpenStreetMap Nominatim reverse API, which is free and open source.
 * @param {number} lat Latitude
 * @param {number} lon Longitude
 * @returns {Promise<Object>} City metadata (name, country)
 */
export async function reverseGeocode(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=en`;

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'WeetherWeatherApp/1.0' // Good practice for Nominatim API
      }
    });
    if (!response.ok) throw new Error('Reverse geocoding response not ok');
    const data = await response.json();
    
    // Extract location name
    const address = data.address || {};
    const city = address.city || address.town || address.village || address.suburb || address.county || 'Current Location';
    const country = address.country || '';
    
    return {
      name: city,
      country: country,
      admin1: address.state || ''
    };
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return {
      name: 'Current Location',
      country: '',
      admin1: ''
    };
  }
}
