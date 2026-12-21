
import React, { useState } from "react";
import axios from "axios";

function Weather() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

const apiKey = "92fea6601513eae7ea14366e2faf25e1";

  const searchWeather = async () => {

    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await axios.get(url);

      setWeather(response.data);

    } catch (error) {

      console.log("API Error:", error.response?.data);

      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Unable to connect. Check your internet.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather">

      <div className="search">

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchWeather();
            }
          }}
        />

        <button onClick={searchWeather}>
          Search
        </button>

      </div>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (

        <div className="result">

          <h2>{weather.name}</h2>

          <h1>{Math.round(weather.main.temp)}°C</h1>

          <p className="description">
            {weather.weather[0].description}
          </p>

          <div className="details">

            <p>
              Feels Like: {Math.round(weather.main.feels_like)}°C
            </p>

            <p>
              Humidity: {weather.main.humidity}%
            </p>

            <p>
              Wind Speed: {weather.wind.speed} m/s
            </p>

          </div>

        </div>

      )}

    </div>
  );
}

export default Weather;
