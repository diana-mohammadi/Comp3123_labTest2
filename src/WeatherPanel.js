
import React from "react";

const kelvinToCelsius = (k) => (k - 273.15).toFixed(1);

function WeatherPanel({ weatherPayload }) {
  if (!weatherPayload) return null;

  const { name, sys, main, weather, wind } = weatherPayload;
  const iconId = weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconId}@2x.png`;

  return (
    <section className="weather-card">
      <header className="weather-card__header">
        <div>
          <h2>
            {name}, {sys.country}
          </h2>
          <p className="weather-card__subtitle">{weather[0].description}</p>
        </div>
        <img src={iconUrl} alt={weather[0].description} />
      </header>

      <div className="weather-card__body">
        <div className="weather-card__temperature">
          {kelvinToCelsius(main.temp)}°C
        </div>

        <div className="weather-card__grid">
          <p>Feels like: {kelvinToCelsius(main.feels_like)}°C</p>
          <p>Min: {kelvinToCelsius(main.temp_min)}°C</p>
          <p>Max: {kelvinToCelsius(main.temp_max)}°C</p>
          <p>Humidity: {main.humidity}%</p>
          <p>Wind: {wind.speed} m/s</p>
          <p>Pressure: {main.pressure} hPa</p>
        </div>
      </div>
    </section>
  );
}

export default WeatherPanel;
