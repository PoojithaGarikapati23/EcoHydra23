// src/pages/Dashboard/UserDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import '../../styles/dashboard.css';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// 🟢 Mock Data: 7-Day Trend (For the mini graph)
const trendData = [
  { day: 'Mon', wqi: 78 },
  { day: 'Tue', wqi: 82 },
  { day: 'Wed', wqi: 75 },
  { day: 'Thu', wqi: 88 },
  { day: 'Fri', wqi: 85 },
  { day: 'Sat', wqi: 90 },
  { day: 'Sun', wqi: 92 },
];

// 🟢 Mock Data: Monthly Trend (For the big graph)
const monthlyData = [
  { month: 'Jan', wqi: 72 },
  { month: 'Feb', wqi: 78 },
  { month: 'Mar', wqi: 75 },
  { month: 'Apr', wqi: 82 },
  { month: 'May', wqi: 88 },
  { month: 'Jun', wqi: 92 },
  { month: 'Jul', wqi: 90 },
  { month: 'Aug', wqi: 85 },
];

// 🟢 Mock Data: Water Quality Distribution (Pie Chart)
const pieData = [
  { name: 'Safe', value: 55 },
  { name: 'Moderate', value: 30 },
  { name: 'Unsafe', value: 15 },
];
const PIE_COLORS = ['#00bfa5', '#ffb300', '#ff5252'];

// Map Markers
const mapMarkers = [
  { id: 1, name: 'Hussain Sagar Lake', lat: 17.4239, lng: 78.4738 },
  { id: 2, name: 'Musi River', lat: 17.3600, lng: 78.4700 },
  { id: 3, name: 'Osmansagar', lat: 17.4500, lng: 78.3200 },
];

const UserDashboard = () => {
  const navigate = useNavigate(); // 🟢 For Quick Action buttons
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sensorUpdate, setSensorUpdate] = useState('Updated 2 min ago');

  // 🟢 Live Clock & Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 🟢 Fix map resize
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // 🟢 Quick Action Handlers
  const handlePredict = () => navigate('/dashboard/prediction');
  const handleGIS = () => navigate('/dashboard/gis');
  const handleDownload = () => {
    alert('📥 Downloading Environmental Report...');
  };

  return (
    <div className={`dashboard-layout ${isDarkMode ? '' : 'light-theme'}`}>
      <Sidebar />
      
      <div className="main-content">
        <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        
        <div className="content-area">
          
          {/* Welcome Banner + Status Info */}
          <div className="welcome-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <h1>Welcome, User 👋</h1>
              <p>Here is an overview of your water quality and environmental monitoring system.</p>
            </div>
            <div style={{ textAlign: 'right', color: isDarkMode ? '#80cbc4' : '#777' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: isDarkMode ? '#fff' : '#333' }}>
                {currentTime.toLocaleDateString()} | {currentTime.toLocaleTimeString()}
              </div>
              <div style={{ fontSize: '0.9rem', marginTop: '4px' }}>
                📡 {sensorUpdate} 
                <span style={{ marginLeft: '15px', color: '#00bfa5', fontWeight: '600' }}>AI: 95% Conf.</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-title">💧 WQI</div>
              <div className="stat-value">82.5</div>
              <div style={{color: '#00bfa5', fontSize: '0.8rem'}}>Good</div>
            </div>
            <div className="stat-card">
              <div className="stat-title">🌤 Weather</div>
              <div className="stat-value">28°C</div>
              <div style={{color: '#777', fontSize: '0.8rem'}}>Sunny</div>
            </div>
            <div className="stat-card">
              <div className="stat-title">🍃 AQI</div>
              <div className="stat-value">45</div>
              <div style={{color: '#00bfa5', fontSize: '0.8rem'}}>Safe</div>
            </div>
            <div className="stat-card">
              <div className="stat-title">💧 Groundwater</div>
              <div className="stat-value">1.2M</div>
              <div style={{color: '#ffb300', fontSize: '0.8rem'}}>Stable</div>
            </div>
          </div>

          {/* 🟢 NEW: 7-Day Trend (Top Left) */}
          <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '25px' }}>
            <div className="dashboard-grid-item" style={{ gridColumn: 'span 2' }}>
              <h3>📈 7-Day WQI Trend</h3>
              <div className="chart-wrapper-dash" style={{ height: '150px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#1a3a35' : '#e0e0e0'} />
                    <XAxis dataKey="day" tick={{fill: isDarkMode ? '#80cbc4' : '#777'}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fill: isDarkMode ? '#80cbc4' : '#777'}} axisLine={false} tickLine={false} domain={[70, 100]} />
                    <Tooltip contentStyle={{backgroundColor: isDarkMode ? '#0a2a25' : '#fff', border: isDarkMode ? '1px solid #1a3a35' : '1px solid #ddd', borderRadius: '8px', color: isDarkMode ? '#fff' : '#333'}} formatter={(value) => [`${value} WQI`, 'Water Quality']} />
                    <Line type="monotone" dataKey="wqi" stroke="#00bfa5" strokeWidth={3} dot={{fill: '#00bfa5', r: 5}} activeDot={{r: 8}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 🟢 NEW: Water Quality Distribution (Pie Chart) */}
            <div className="dashboard-grid-item">
              <h3>🍩 Distribution</h3>
              <div className="chart-wrapper-dash" style={{ height: '150px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{backgroundColor: isDarkMode ? '#0a2a25' : '#fff', border: isDarkMode ? '1px solid #1a3a35' : '1px solid #ddd', borderRadius: '8px', color: isDarkMode ? '#fff' : '#333'}} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.75rem', color: isDarkMode ? '#80cbc4' : '#777' }}>
                <span><span style={{color:'#00bfa5'}}>●</span> Safe</span>
                <span><span style={{color:'#ffb300'}}>●</span> Moderate</span>
                <span><span style={{color:'#ff5252'}}>●</span> Unsafe</span>
              </div>
            </div>
          </div>

          {/* 🟢 NEW: Monthly WQI Trend + Quick Actions */}
          <div className="dashboard-grid">
            <div className="dashboard-grid-column">
              <div className="dashboard-grid-item">
                <h3>📊 Monthly WQI Trend</h3>
                <div className="chart-wrapper-dash" style={{ height: '200px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#1a3a35' : '#e0e0e0'} />
                      <XAxis dataKey="month" tick={{fill: isDarkMode ? '#80cbc4' : '#777'}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: isDarkMode ? '#80cbc4' : '#777'}} axisLine={false} tickLine={false} domain={[60, 100]} />
                      <Tooltip contentStyle={{backgroundColor: isDarkMode ? '#0a2a25' : '#fff', border: isDarkMode ? '1px solid #1a3a35' : '1px solid #ddd', borderRadius: '8px', color: isDarkMode ? '#fff' : '#333'}} />
                      <Line type="monotone" dataKey="wqi" stroke="#00bfa5" strokeWidth={3} dot={{fill: '#00bfa5', r: 5}} activeDot={{r: 8}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* 🟢 NEW: Quick Action Buttons */}
            <div className="dashboard-grid-column">
              <div className="dashboard-grid-item" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3>⚡ Quick Actions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                  <button onClick={handlePredict} className="quick-action-btn" style={{ padding: '12px', background: '#00bfa5', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>🔮 Predict Water</button>
                  <button onClick={handleGIS} className="quick-action-btn" style={{ padding: '12px', background: '#0a2a25', color: '#80cbc4', border: '1px solid #1a3a35', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>🗺 Open GIS</button>
                  <button onClick={handleDownload} className="quick-action-btn" style={{ padding: '12px', background: '#0a2a25', color: '#80cbc4', border: '1px solid #1a3a35', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>📥 Download Report</button>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section (Kept at bottom for reference) */}
          <div className="dashboard-grid" style={{ marginTop: '25px' }}>
            <div className="dashboard-grid-item">
              <h3>🗺 Live GIS Map</h3>
              <div className="map-container-dash">
                <MapContainer center={[17.3850, 78.4867]} zoom={11} style={{ height: '250px', width: '100%', borderRadius: '8px' }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {mapMarkers.map((marker) => (
                    <Marker key={marker.id} position={[marker.lat, marker.lng]}>
                      <Popup><strong>{marker.name}</strong></Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
            <div className="dashboard-grid-item">
              <h3>🤖 AI Recommendation</h3>
              <p style={{color: isDarkMode ? '#80cbc4' : '#555', fontSize: '0.95rem', lineHeight: '1.6'}}>
                Based on current WQI (82.5), the water is safe. Consider adding <strong> 2 new recharge pits</strong> in the northern zone to maintain groundwater levels.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;