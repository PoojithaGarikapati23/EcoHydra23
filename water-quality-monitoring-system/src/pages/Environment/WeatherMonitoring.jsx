// src/pages/Environment/WeatherMonitoring.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import './WeatherMonitoring.css';

// NOTE: Replace this with your actual OpenWeatherMap API Key
const API_KEY = '8da619e7c406ac29e41c4e3847757cbb'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const WeatherMonitoring = () => {
  const [city, setCity] = useState('Guntur');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock data to display immediately when page loads
  const initialMockData = {
    name: 'Guntur',
    main: { temp: 36, humidity: 50, pressure: 1006, feels_like: 36 },
    wind: { speed: 24.1, deg: 45 }, // Added Wind Direction
    visibility: 16100,
    weather: [{ description: 'Partly Sunny • Hazy sunshine with a warm breeze' }],
    aqi: 55,
    sys: { sunrise: 1720435200, sunset: 1720489200 }, // Mock timestamps
    rain: { '1h': 0 },
  };

  const mockForecast = [
    { day: 'Mon', temp: 34, rain: 20 },
    { day: 'Tue', temp: 32, rain: 45 },
    { day: 'Wed', temp: 29, rain: 60 },
    { day: 'Thu', temp: 31, rain: 15 },
    { day: 'Fri', temp: 33, rain: 5 },
    { day: 'Sat', temp: 30, rain: 35 },
    { day: 'Sun', temp: 28, rain: 50 },
  ];

  // 🟢 Mock Pressure Trend Data
  const pressureTrendData = [
    { time: '6AM', pressure: 1004 },
    { time: '9AM', pressure: 1006 },
    { time: '12PM', pressure: 1008 },
    { time: '3PM', pressure: 1005 },
    { time: '6PM', pressure: 1002 },
    { time: '9PM', pressure: 1001 },
  ];

  // Function to fetch real weather data
  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    try {
      const currentRes = await axios.get(`${BASE_URL}/weather`, {
        params: { q: cityName, units: 'metric', appid: API_KEY }
      });
      
      const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
        params: { q: cityName, units: 'metric', appid: API_KEY }
      });

      const processedForecast = forecastRes.data.list
        .filter((item, index) => index % 8 === 0)
        .slice(0, 7)
        .map((item, index) => ({
          day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index] || 'Day',
          temp: Math.round(item.main.temp),
          rain: Math.round(item.pop * 100),
        }));

      setWeatherData(currentRes.data);
      setForecastData(processedForecast);
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  // 🟢 Helper: Format timestamp to time string
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // 🟢 Helper: Convert wind degree to direction
  const getWindDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((deg % 360) / 45)) % 8;
    return directions[index];
  };

  // 🟢 Helper: Get AQI Category
  const getAQICategory = (aqi) => {
    if (aqi <= 50) return { label: 'Good', color: '#00bfa5' };
    if (aqi <= 100) return { label: 'Moderate', color: '#ffb300' };
    if (aqi <= 150) return { label: 'Unhealthy', color: '#ff5252' };
    return { label: 'Hazardous', color: '#d32f2f' };
  };

  // Use real data if available, otherwise mock data
  const currentData = weatherData || initialMockData;
  const currentForecast = forecastData || mockForecast;
  const aqiInfo = getAQICategory(currentData.aqi || 55);

  return (
    <div className="dashboard-layout dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="content-area weather-page">
          {/* Header */}
          <div className="weather-header">
            <div className="weather-title">
              <span className="icon-large">🌧</span>
              <div>
                <h1>Weather Monitoring</h1>
                <p>Real-time weather data and forecasts</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="search-container">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Enter city name (e.g., Hyderabad)" 
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <button type="submit" className="search-btn">⚡ Search</button>
          </form>

          {/* 🟢 Top Stats Row (Sunrise, Sunset, AQI, UV) */}
          <div className="stats-row">
            <div className="stat-card teal-glow">
              <span className="stat-label">🌅 SUNRISE</span>
              <div className="stat-value" style={{ fontSize: '1.3rem' }}>
                {formatTime(currentData.sys?.sunrise || 1720435200)}
              </div>
            </div>
            <div className="stat-card orange-glow">
              <span className="stat-label">🌇 SUNSET</span>
              <div className="stat-value" style={{ fontSize: '1.3rem' }}>
                {formatTime(currentData.sys?.sunset || 1720489200)}
              </div>
            </div>
            <div className="stat-card green-glow" style={{ borderColor: aqiInfo.color }}>
              <span className="stat-label">🍃 AQI</span>
              <div className="stat-value" style={{ color: aqiInfo.color, fontSize: '1.8rem' }}>
                {currentData.aqi || 55}
              </div>
              <div style={{ color: aqiInfo.color, fontSize: '0.8rem', fontWeight: '600' }}>
                {aqiInfo.label}
              </div>
            </div>
            <div className="stat-card blue-glow">
              <span className="stat-label">☀️ UV INDEX</span>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>8</div>
            </div>
          </div>

          {/* Main Location Card */}
          <div className="main-location-card">
            <div className="location-left">
              <div className="loc-icon">🌧</div>
              <div>
                <h2>{currentData.name}</h2>
                <p className="weather-desc">
                  {currentData.weather?.[0]?.description || 'Partly Sunny'}
                </p>
              </div>
            </div>
            <div className="location-right">
              <div className="big-temp">{Math.round(currentData.main?.temp || 36)}°</div>
              <span className="feels-like">Feels like {Math.round(currentData.main?.feels_like || 36)}°</span>
            </div>
          </div>

          {/* 🟢 Sub Stats Row (Rain Prob, Wind Direction, Wind Speed, Pressure) */}
          <div className="sub-stats-row">
            <div className="sub-stat-card">
              <span className="sub-icon">🌧</span>
              <div className="sub-value">{currentForecast[0]?.rain || 20}%</div>
              <div style={{ color: '#4a7872', fontSize: '0.8rem' }}>Rain Probability</div>
            </div>
            <div className="sub-stat-card">
              <span className="sub-icon">🧭</span>
              <div className="sub-value">{getWindDirection(currentData.wind?.deg || 45)}</div>
              <div style={{ color: '#4a7872', fontSize: '0.8rem' }}>Wind Direction</div>
            </div>
            <div className="sub-stat-card">
              <span className="sub-icon">💨</span>
              <div className="sub-value">{Math.round(currentData.wind?.speed || 24)} km/h</div>
              <div style={{ color: '#4a7872', fontSize: '0.8rem' }}>Wind Speed</div>
            </div>
            <div className="sub-stat-card">
              <span className="sub-icon">📊</span>
              <div className="sub-value">{currentData.main?.pressure || 1006} hPa</div>
              <div style={{ color: '#4a7872', fontSize: '0.8rem' }}>Pressure</div>
            </div>
          </div>

          {/* 🟢 Air Pressure Trend Chart */}
          <div className="charts-row" style={{ marginBottom: '20px' }}>
            <div className="chart-card" style={{ gridColumn: 'span 2' }}>
              <h3>📈 Air Pressure Trend (Today)</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pressureTrendData}>
                    <CartesianGrid stroke="#1a3a35" vertical={false} />
                    <XAxis dataKey="time" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} domain={[1000, 1010]} />
                    <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: 'none', color: '#fff'}} />
                    <Line type="monotone" dataKey="pressure" stroke="#00bcd4" strokeWidth={3} dot={{fill: '#00bcd4', r: 5}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-row">
            {/* Line Chart - Temperature */}
            <div className="chart-card">
              <h3>7-Day Temperature Forecast</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentForecast}>
                    <CartesianGrid stroke="#1a3a35" vertical={false} />
                    <XAxis dataKey="day" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: 'none', color: '#fff'}} />
                    <Line type="monotone" dataKey="temp" stroke="#ffb300" strokeWidth={3} dot={{fill: '#ffb300', r: 5}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart - Rainfall */}
            <div className="chart-card">
              <h3>Rainfall Forecast (mm)</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={currentForecast}>
                    <CartesianGrid stroke="#1a3a35" vertical={false} />
                    <XAxis dataKey="day" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: 'none', color: '#fff'}} />
                    <Bar dataKey="rain" fill="#00bcd4" barSize={40} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WeatherMonitoring;