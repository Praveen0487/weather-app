import { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const API_KEY = "7f471e37aa3adff480457148de8ec9c5";

  const getWeather = async () => {
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"7f471e37aa3adff480457148de8ec9c5"}`;

    const res = await axios.get(url);
    setData(res.data);
  };

  return (
    <div className="weather-box">
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {data && (
        <div className="result">
          <h3>{data.name}</h3>
          <p>🌡 Temperature: {data.main.temp}°C</p>
          <p>💧 Humidity: {data.main.humidity}%</p>
          <p>🌬 Wind: {data.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}
