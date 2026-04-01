import { useState, useRef } from "react";
import axios from "axios";
import "./App.css";
import WeatherInformations from "./components/TempoInfo/WeatherInformations";
import WeatherInformation5 from "./components/TempoInfo5Days/WeatherInformation5";

function App() {
  const [weather, setWeather] = useState();
  const [weather5Days, setWeather5Days] = useState();
  const [showWeather, setShowWeather] = useState(false);
  const inputRef = useRef();

  async function searchCity() {
    const city = inputRef.current.value;
    const key = "1511212e791ecd743992bb8c532e5ead";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`;
    const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&lang=pt_br&units=metric`;

    const apiInfo = await axios.get(url);
    const apiInfo5Days = await axios.get(urlForecast);

    setWeather(apiInfo.data);
    setWeather5Days(apiInfo5Days.data);

    setShowWeather(true); // 🔥 ativa animação
  }

  return (
    <div className={`container ${showWeather ? "show" : ""}`}>
      <h1>Previsão do Tempo</h1>

      <input ref={inputRef} type="text" placeholder="Digite o nome da cidade" />

      <button onClick={searchCity}>Buscar</button>

      {weather && <WeatherInformations weather={weather} />}
      {weather5Days && <WeatherInformation5 weather5Days={weather5Days} />}
    </div>
  );
}

export default App;
