import React, { useEffect, useState } from "react";
import WeatherPanel from "./WeatherPanel";
import "./App.css";

const API_ENDPOINT = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const [searchTerm, setSearchTerm] = useState("Toronto");   // text box
  const [selectedCity, setSelectedCity] = useState("Toronto"); // which city to fetch
  const [weatherPayload, setWeatherPayload] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const apiKey = process.env.REACT_APP_OPENWEATHER_KEY;

  const retrieveWeather = async (cityName) => {
    try {
      setLoadingStatus(true);
      setErrorMessage("");

      const res = await fetch(
        `${API_ENDPOINT}?q=${encodeURIComponent(cityName)}&appid=${apiKey}`
      );

      if (!res.ok) {
        throw new Error("City not found. Please try again.");
      }

      const json = await res.json();
      setWeatherPayload(json);
    } catch (err) {
      setWeatherPayload(null);
      setErrorMessage(err.message);
    } finally {
      setLoadingStatus(false);
    }
  };

  // fetch on first load + whenever selectedCity changes
  useEffect(() => {
    if (!apiKey) return;
    retrieveWeather(selectedCity);
    
  }, [selectedCity, apiKey]);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!searchTerm.trim()) return;
    setSelectedCity(searchTerm.trim());
  };

  return (
    <main className="app-shell">
      <div className="app-card">
        <h1 className="app-title">Simple Weather App</h1>

        <form className="search-form" onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Type a city (e.g., Toronto, London)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button" type="submit">
            Show Weather
          </button>
        </form>

        {loadingStatus && (
          <p className="info-text">Fetching latest weather data...</p>
        )}

        {!loadingStatus && errorMessage && (
          <p className="info-text info-text--error">{errorMessage}</p>
        )}

        {!loadingStatus && !errorMessage && (
          <WeatherPanel weatherPayload={weatherPayload} />
        )}
      </div>
    </main>
  );
}

export default App;
