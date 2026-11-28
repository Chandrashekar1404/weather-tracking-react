
function WeatherDetails({ weather }) {

  if (!weather) {
    return null;
  }

  return (

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

      <div className="bg-white p-5 rounded-2xl shadow">

        <p className="text-gray-500">
          Humidity
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {weather.main.humidity}%
        </h2>

      </div>


      <div className="bg-white p-5 rounded-2xl shadow">

        <p className="text-gray-500">
          Wind Speed
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {weather.wind.speed} m/s
        </h2>

      </div>


      <div className="bg-white p-5 rounded-2xl shadow">

        <p className="text-gray-500">
          Pressure
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {weather.main.pressure} hPa
        </h2>

      </div>


      <div className="bg-white p-5 rounded-2xl shadow">

        <p className="text-gray-500">
          Visibility
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {(weather.visibility / 1000).toFixed(1)} km
        </h2>

      </div>

    </div>

  );

}

export default WeatherDetails;
