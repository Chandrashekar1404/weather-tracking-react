
import axios from "axios";

// API key from .env file
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Base URLs
const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";

const CURRENT_WEATHER_URL =
  "https://api.openweathermap.org/data/2.5/weather";

const FORECAST_URL =
  "https://api.openweathermap.org/data/2.5/forecast";


// Function to get weather information
export async function getWeatherByCity(city) {

  // Step 1: Get latitude and longitude
  const geoResponse = await axios.get(GEO_URL, {
    params: {
      q: city,
      limit: 1,
      appid: API_KEY
    }
  });

  // Check whether city exists
  if (geoResponse.data.length === 0) {
    throw new Error("City not found. Please enter a valid city.");
  }

  // Store latitude and longitude
  const latitude = geoResponse.data[0].lat;
  const longitude = geoResponse.data[0].lon;

  // Step 2: Get current weather and forecast
  const currentResponse = await axios.get(CURRENT_WEATHER_URL, {
    params: {
      lat: latitude,
      lon: longitude,
      appid: API_KEY,
      units: "metric"
    }
  });

  const forecastResponse = await axios.get(FORECAST_URL, {
    params: {
      lat: latitude,
      lon: longitude,
      appid: API_KEY,
      units: "metric"
    }
  });

  // Step 3: Return both responses
  return {
    currentWeather: currentResponse.data,
    forecast: forecastResponse.data
  };

}
