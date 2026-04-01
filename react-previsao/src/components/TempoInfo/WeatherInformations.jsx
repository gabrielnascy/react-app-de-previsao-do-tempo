import "./WeatherInformations.css";

function WeatherInformations({ weather }) {
  if (!weather || !weather.weather || !weather.main) {
    return <p>Carregando...</p>;
  }

  const icon = weather.weather[0].icon;
  const description = weather.weather[0].description;
  const temp = weather.main.temp;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-container">
      <h2>{weather.name}</h2>
      <div className="weather-info">
        <img src={iconUrl} alt={description} />

        <p className="weather-temp">{Math.round(temp)}°C</p>
      </div>
      <p className="description">{description}</p>
      <div className="details">
        <p>Sensação Térmica: {weather.main.feels_like}°C </p>
        <p>Umidade: {weather.main.humidity}% </p>
        <p>Pressão: {weather.main.pressure} </p>
      </div>
    </div>
  );
}

export default WeatherInformations;
