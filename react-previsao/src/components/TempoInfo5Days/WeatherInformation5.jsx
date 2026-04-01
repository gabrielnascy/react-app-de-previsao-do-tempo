import "./WeatherInformation5.css";

function WeatherInformation5({ weather5Days }) {
  console.log("weather5Days:", weather5Days);

  if (!weather5Days || !weather5Days.list) {
    return <p>Carregando...</p>;
  }

  let dailyForecast = {};

  for (let forecast of weather5Days.list) {
    const date = new Date(forecast.dt * 1000).toISOString().split("T")[0];

    if (!dailyForecast[date]) {
      dailyForecast[date] = forecast;
    }
  }

  const next5DaysForecast = Object.values(dailyForecast).slice(0, 5);

  function convertDate(forecast) {
    return new Date(forecast.dt * 1000).toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
    });
  }

  return (
    <div className="weather-container">
      <h3>Previsão dos próximos 5 dias</h3>

      <div className="weather-list">
        {next5DaysForecast.map((forecast) => (
          <div key={forecast.dt} className="weather-item">
            <p className="forecast-day">{convertDate(forecast)}</p>

            <img
              src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
              alt={forecast.weather[0].description}
            />

            <p className="forecast-description">
              {forecast.weather[0].description}
            </p>

            <p>
              {Math.round(forecast.main.temp_min)}°C /{" "}
              {Math.round(forecast.main.temp_max)}°C
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherInformation5;
