
function CurrentWeather({ weather }) {

  if (!weather) {
    return null;
  }

  const iconCode = weather.weather[0].icon;

  const iconURL =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (

    <div className="bg-gradient-to-br from-blue-500 to-indigo-700 text-white p-8 rounded-3xl shadow-lg">

      <h2 className="text-2xl font-semibold">
        {weather.name}, {weather.sys.country}
      </h2>

      <div className="flex items-center justify-between mt-6">

        <div>

          <h1 className="text-6xl font-bold">
            {Math.round(weather.main.temp)}°C
          </h1>

          <p className="text-lg mt-3 capitalize">
            {weather.weather[0].description}
          </p>

          <p className="mt-2 text-blue-100">
            Feels like {Math.round(weather.main.feels_like)}°C
          </p>

        </div>

        <img
          src={iconURL}
          alt="Weather icon"
          className="w-32 h-32"
        />

      </div>

    </div>

  );

}

export default CurrentWeather;
