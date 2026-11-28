
import { useState, useEffect, useCallback } from "react";

import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
// import WeatherDetails from "./components/WeatherDetails";
import WeatherDetails from "./components/weatherDetails";
// import Forecast from "./components/Forecast";
import Forecast from "./components/ForeCast";

// import { getWeatherByCity } from "./services/weatherService";
import { getWeatherByCity } from "./services/WeatherService";


function App() {

  // Store current weather
  const [weather, setWeather] = useState(null);

  // Store forecast information
  const [forecast, setForecast] = useState(null);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error state
  const [error, setError] = useState("");


  // Function to fetch weather information
  const searchWeather = useCallback(async function(city) {

    setLoading(true);
    setError("");

    try {

      const data = await getWeatherByCity(city);

      setWeather(data.currentWeather);
      setForecast(data.forecast);

    }
    catch (error) {

      setError(error.message);

      setWeather(null);
      setForecast(null);

    }
    finally {

      setLoading(false);

    }

  }, []);


  // Load Hyderabad weather when application starts
  useEffect(function() {

    searchWeather("Hyderabad");

  }, [searchWeather]);


  return (

    <div className="min-h-screen bg-slate-100 p-5 md:p-10">

      <div className="max-w-6xl mx-auto">

        {/* Dashboard Header */}

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-3">

          Weather Dashboard

        </h1>

        <p className="text-center text-gray-500 mb-8">

          Check current weather and forecast information

        </p>


        {/* Search Component */}

        <div className="flex justify-center mb-8">

          <SearchBar onSearch={searchWeather} />

        </div>


        {/* Loading Message */}

        {loading && (

          <p className="text-center text-blue-600 font-semibold mb-5">

            Loading weather information...

          </p>

        )}


        {/* Error Message */}

        {error && (

          <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-5 text-center">

            {error}

          </div>

        )}


        {/* Weather Information */}

        {weather && !loading && (

          <>

            <CurrentWeather weather={weather} />

            <WeatherDetails weather={weather} />

            <Forecast forecast={forecast} />

          </>

        )}

      </div>

    </div>

  );

}

export default App;
