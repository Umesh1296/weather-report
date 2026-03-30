import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';

function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = '6432e5bb1e34e25ca9680c65fdcacb2a';

  const getWeatherEmoji = (weatherId) => {
    if (weatherId >= 200 && weatherId < 300) return '⛈️';
    if (weatherId >= 300 && weatherId < 400) return '🌧️';
    if (weatherId >= 500 && weatherId < 600) return '🌧️';
    if (weatherId >= 600 && weatherId < 700) return '❄️';
    if (weatherId >= 700 && weatherId < 800) return '🌫️';
    if (weatherId === 800) return '☀️';
    if (weatherId === 801) return '⛅';
    if (weatherId >= 802) return '☁️';
    return '🌤️';
  };

  const searchWeather = async () => {
    if (city.trim() === '') {
      setError('Please enter a city name 🏙️');
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const response = await axios.get(url);
      setWeatherData(response.data);
      setError('');
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('City not found. Please check the name and try again 😕');
      } else {
        setError('Something went wrong. Please try again later 😔');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchWeather();
    }
  };

  return (
    <main className="weather-container">
      <header className="weather-header">
        <h1>Weather Report 🌦️</h1>
        <p>Search any city to get real-time weather updates</p>
      </header>

      <section className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name... 🔍"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={searchWeather} disabled={loading}>
            {loading ? 'Searching...' : 'Search 🔎'}
          </button>
        </div>
      </section>

      {error && (
        <section className="error-message">
          <p>{error}</p>
        </section>
      )}

      {loading && (
        <section className="loading-spinner">
          <div className="spinner"></div>
          <p>Fetching weather data... 🌐</p>
        </section>
      )}

      {weatherData && (
        <section className="weather-result">
          <div className="location-info">
            <h2>
              📍 {weatherData.name}, {weatherData.sys.country}
            </h2>
            <p className="coordinates">
              🌍 Lat: {weatherData.coord.lat}° | Lon: {weatherData.coord.lon}°
            </p>
          </div>

          <div className="weather-details-grid">
            <div className="weather-card main-temp">
              <span className="weather-emoji">
                {getWeatherEmoji(weatherData.weather[0].id)}
              </span>
              <h3 className="temperature">{Math.round(weatherData.main.temp)}°C</h3>
              <p className="condition">{weatherData.weather[0].description}</p>
              <p className="feels-like">
                Feels like {Math.round(weatherData.main.feels_like)}°C 🌡️
              </p>
            </div>

            <div className="weather-card">
              <span className="card-icon">💧</span>
              <h4>Humidity</h4>
              <p className="card-value">{weatherData.main.humidity}%</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">💨</span>
              <h4>Wind Speed</h4>
              <p className="card-value">{weatherData.wind.speed} m/s</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">👁️</span>
              <h4>Visibility</h4>
              <p className="card-value">{(weatherData.visibility / 1000).toFixed(1)} km</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">🌡️</span>
              <h4>Pressure</h4>
              <p className="card-value">{weatherData.main.pressure} hPa</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">☁️</span>
              <h4>Cloud Cover</h4>
              <p className="card-value">{weatherData.clouds.all}%</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">🔽</span>
              <h4>Min Temp</h4>
              <p className="card-value">{Math.round(weatherData.main.temp_min)}°C</p>
            </div>

            <div className="weather-card">
              <span className="card-icon">🔼</span>
              <h4>Max Temp</h4>
              <p className="card-value">{Math.round(weatherData.main.temp_max)}°C</p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default Weather;
