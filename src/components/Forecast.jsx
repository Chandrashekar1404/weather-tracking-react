
function Forecast({ forecast }) {

  if (!forecast || !forecast.list) {
    return null;
  }

  // Select one forecast entry around 12 PM
  const dailyForecast = forecast.list.filter(function(item) {

    return item.dt_txt.includes("12:00:00");

  });

  return (

    <div className="mt-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        5-Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

        {dailyForecast.map(function(item) {

          const date = new Date(item.dt_txt);

          const iconURL =
            `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

          return (

            <div
              key={item.dt}
              className="bg-white rounded-2xl p-4 text-center shadow"
            >

              <p className="font-semibold text-gray-600">
                {date.toLocaleDateString("en-US", {
                  weekday: "short"
                })}
              </p>

              <img
                src={iconURL}
                alt="Weather"
                className="w-20 h-20 mx-auto"
              />

              <h3 className="text-2xl font-bold">
                {Math.round(item.main.temp)}°C
              </h3>

              <p className="text-sm text-gray-500 capitalize mt-2">
                {item.weather[0].description}
              </p>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default Forecast;
