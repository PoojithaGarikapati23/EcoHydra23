// src/pages/GIS/GISDashboard.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline, useMapEvents, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './GISDashboard.css';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom colored markers
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 10px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

function ChangeMapView({ center }) {
  const map = useMap();
  map.flyTo(center, 11);
  return null;
}

function MapEvents({ setRouteStart, setRouteEnd, routeStart }) {
  useMapEvents({
    click(e) {
      if (routeStart) {
        setRouteEnd([e.latlng.lat, e.latlng.lng]);
      }
    },
  });
  return null;
}

const initialSources = [
  { id: 1, name: 'Hussain Sagar Lake', type: 'Lake', lat: 17.4239, lng: 78.4738, wqi: 65, status: 'Moderate', color: '#ffb300', ph: 7.2, temp: 28, do: 7.5, tds: 240, updated: '2 min ago' },
  { id: 2, name: 'Musi River', type: 'River', lat: 17.3600, lng: 78.4700, wqi: 42, status: 'Unsafe', color: '#ff5252', ph: 6.5, temp: 30, do: 3.2, tds: 680, updated: '5 min ago' },
  { id: 3, name: 'Osmansagar', type: 'Reservoir', lat: 17.4500, lng: 78.3200, wqi: 88, status: 'Safe', color: '#4caf50', ph: 7.8, temp: 27, do: 7.5, tds: 180, updated: '1 hour ago' },
  { id: 4, name: 'Himayatsagar', type: 'Reservoir', lat: 17.3900, lng: 78.3500, wqi: 82, status: 'Safe', color: '#4caf50', ph: 7.5, temp: 26, do: 6.8, tds: 220, updated: '2 hours ago' },
  { id: 5, name: 'Mir Alam Tank', type: 'Lake', lat: 17.3700, lng: 78.4600, wqi: 55, status: 'Moderate', color: '#ffb300', ph: 6.8, temp: 29, do: 4.5, tds: 520, updated: '30 min ago' },
];

const GISDashboard = () => {
  const [sources, setSources] = useState(initialSources);
  const [selectedSource, setSelectedSource] = useState(null);
  const [filter, setFilter] = useState('All');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState([17.3850, 78.4867]);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [mapLayer, setMapLayer] = useState('street');
  const [routeStart, setRouteStart] = useState(null);
  const [routeEnd, setRouteEnd] = useState(null);
  const [distance, setDistance] = useState(null);

  const handleCardClick = (source) => {
    setSelectedSource(source);
    setMapCenter([source.lat, source.lng]);
  };

  const handleRouteToSource = (source) => {
    setRouteStart([source.lat, source.lng]);
    alert(`Click anywhere on the map to set the destination for ${source.name}.`);
  };

  useEffect(() => {
    if (routeStart && routeEnd) {
      const from = L.latLng(routeStart[0], routeStart[1]);
      const to = L.latLng(routeEnd[0], routeEnd[1]);
      setDistance((from.distanceTo(to) / 1000).toFixed(2));
    }
  }, [routeEnd]);

  const [newSource, setNewSource] = useState({
    name: '', type: 'Lake', lat: '', lng: '', wqi: '', status: 'Safe', color: '#4caf50', ph: '', temp: '', do: '', tds: ''
  });

  const filteredSources = filter === 'All' ? sources : sources.filter(source => source.status === filter);

  const handleAddSource = (e) => {
    e.preventDefault();
    const newId = sources.length + 1;
    const newEntry = { ...newSource, id: newId, color: newSource.status === 'Safe' ? '#4caf50' : newSource.status === 'Moderate' ? '#ffb300' : '#ff5252', updated: 'Just now' };
    setSources([...sources, newEntry]);
    setMapCenter([parseFloat(newSource.lat), parseFloat(newSource.lng)]);
    setSelectedSource(newEntry);
    setShowAddForm(false);
    setNewSource({ name: '', type: 'Lake', lat: '', lng: '', wqi: '', status: 'Safe', color: '#4caf50', ph: '', temp: '', do: '', tds: '' });
  };

  const handleSearchLocation = async (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${searchQuery}`);
      const data = await response.json();
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lng);
        setMapCenter([lat, lng]);
      } else {
        alert("Location not found.");
      }
    } catch (error) {
      alert("Error searching for location.");
    }
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setMapCenter([latitude, longitude]);
        },
        () => alert("Unable to retrieve your location.")
      );
    } else {
      alert("Geolocation is not supported.");
    }
  };

  return (
    <div className={`dashboard-layout ${isDarkMode ? 'gis-dark-theme' : 'gis-light-theme'}`}>
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area gis-page">
          <div className="gis-header">
            <div className="gis-title">
              <div className="gis-logo">🗺</div>
              <div><h1>GIS Water Source Map</h1><p>Interactive mapping of water sources & pollution zones</p></div>
            </div>
            <div className="gis-actions">
              <button className="action-btn light-btn" onClick={() => setIsDarkMode(!isDarkMode)}>{isDarkMode ? '☀ Light' : '🌙 Dark'}</button>
              <button className="action-btn add-btn" onClick={() => setShowAddForm(true)}>+ Add Source</button>
              <button className="action-btn" onClick={() => setShowHeatmap(!showHeatmap)}>{showHeatmap ? '🔥 Hide Heatmap' : '🔥 Show Heatmap'}</button>
              <button className="action-btn" onClick={() => setMapLayer(mapLayer === 'street' ? 'satellite' : 'street')}>{mapLayer === 'street' ? '🛰️ Satellite' : '🗺️ Street'}</button>
              <button className="action-btn" onClick={handleLocateMe}>📍 Locate Me</button>
            </div>
          </div>

          <form onSubmit={handleSearchLocation} className="location-search-bar">
            <input type="text" placeholder="Search for a city..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <button type="submit">🔍 Search</button>
          </form>

          <div className="filter-pills">
            {['All', 'Safe', 'Moderate', 'Unsafe', 'Hazardous'].map((status) => (
              <button key={status} className={`pill ${filter === status ? 'active' : ''}`} onClick={() => setFilter(status)}>
                {status} ({status === 'All' ? sources.length : sources.filter(s => s.status === status).length})
              </button>
            ))}
          </div>

          <div className="gis-layout">
            <div className="map-container">
              <MapContainer center={mapCenter} zoom={11} style={{ height: '100%', width: '100%', borderRadius: '12px' }}>
                {mapLayer === 'street' ? <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /> : <TileLayer url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png" />}
                <ChangeMapView center={mapCenter} />
                <MapEvents setRouteStart={setRouteStart} setRouteEnd={setRouteEnd} routeStart={routeStart} />
                
                {/* 🟢 CSS-BASED HEATMAP LAYER (No external library needed) */}
                {showHeatmap && sources.map((source) => (
                  <CircleMarker
                    key={`heat-${source.id}`}
                    center={[source.lat, source.lng]}
                    radius={20 + (source.wqi / 10)}
                    pathOptions={{
                      color: source.color,
                      fillColor: source.color,
                      fillOpacity: 0.4,
                      weight: 0
                    }}
                  />
                ))}

                {routeStart && routeEnd && <Polyline positions={[routeStart, routeEnd]} color="#00bfa5" weight={4} />}
                {filteredSources.map((source) => (
                  <Marker key={source.id} position={[source.lat, source.lng]} icon={createCustomIcon(source.color)} eventHandlers={{ click: () => setSelectedSource(source) }}>
                    <Popup>
                      <div className="gis-popup">
                        <h3>📍 {source.name}</h3>
                        <div className="popup-grid">
                          <span><strong>pH:</strong> {source.ph}</span>
                          <span><strong>Temp:</strong> {source.temp}°C</span>
                          <span><strong>DO:</strong> {source.do} mg/L</span>
                          <span><strong>TDS:</strong> {source.tds} mg/L</span>
                          <span><strong>Prediction:</strong> <span style={{color: source.color, fontWeight: 'bold'}}>{source.status}</span></span>
                          <span><strong>Updated:</strong> {source.updated}</span>
                        </div>
                        <button className="popup-route-btn" onClick={(e) => { e.stopPropagation(); handleRouteToSource(source); }}>🧭 Route to Source</button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
            <div className="info-panel">
              {selectedSource ? (
                <div className="source-details">
                  <h3>📍 {selectedSource.name}</h3>
                  <p><strong>Type:</strong> {selectedSource.type}</p>
                  <p><strong>WQI Score:</strong> {selectedSource.wqi}</p>
                  <p style={{ color: selectedSource.color, fontWeight: 'bold' }}>Status: {selectedSource.status}</p>
                  <p><strong>Last Updated:</strong> {selectedSource.updated}</p>
                  {distance && (
                    <div className="distance-display">
                      <h4>📏 Distance</h4>
                      <p>{distance} km</p>
                      <button className="clear-route-btn" onClick={() => { setRouteStart(null); setRouteEnd(null); setDistance(null); }}>Clear Route</button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="placeholder-msg">
                  <span>📍</span>
                  <p>Click a marker on the map to view detailed information.</p>
                </div>
              )}
              <div className="legend-box">
                <h4>Status Legend</h4>
                <div className="legend-item"><span className="dot safe"></span> Safe (80+)</div>
                <div className="legend-item"><span className="dot moderate"></span> Moderate (50-79)</div>
                <div className="legend-item"><span className="dot unsafe"></span> Unsafe (25-49)</div>
                <div className="legend-item"><span className="dot hazardous"></span> Hazardous (&lt;25)</div>
              </div>
            </div>
          </div>

          <div className="source-list">
            {filteredSources.map((source) => (
              <div key={source.id} className={`source-card ${source.status.toLowerCase()}`} onClick={() => handleCardClick(source)}>
                <div className="card-left"><div className="status-dot" style={{ backgroundColor: source.color }}></div><div><h4>{source.name}</h4><p>{source.type}</p></div></div>
                <div className="card-right"><div className="wqi-score">{source.wqi}</div><div className="wqi-status" style={{ color: source.color }}>{source.status}</div></div>
              </div>
            ))}
          </div>

          {showAddForm && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h3>Add New Water Source</h3>
                <form onSubmit={handleAddSource}>
                  <div className="form-group"><label>Name</label><input type="text" placeholder="e.g. Lake View" required value={newSource.name} onChange={(e) => setNewSource({...newSource, name: e.target.value})} /></div>
                  <div className="form-group"><label>Type</label><select value={newSource.type} onChange={(e) => setNewSource({...newSource, type: e.target.value})}><option value="Lake">Lake</option><option value="River">River</option><option value="Reservoir">Reservoir</option></select></div>
                  <div className="form-row"><div className="form-group"><label>Lat</label><input type="number" step="0.0001" placeholder="17.5000" required value={newSource.lat} onChange={(e) => setNewSource({...newSource, lat: e.target.value})} /></div><div className="form-group"><label>Lng</label><input type="number" step="0.0001" placeholder="78.5000" required value={newSource.lng} onChange={(e) => setNewSource({...newSource, lng: e.target.value})} /></div></div>
                  <div className="form-group"><label>WQI</label><input type="number" placeholder="e.g. 75" required value={newSource.wqi} onChange={(e) => setNewSource({...newSource, wqi: e.target.value})} /></div>
                  <div className="form-group"><label>Status</label><select value={newSource.status} onChange={(e) => setNewSource({...newSource, status: e.target.value})}><option value="Safe">Safe</option><option value="Moderate">Moderate</option><option value="Unsafe">Unsafe</option></select></div>
                  <div className="form-row"><div className="form-group"><label>pH</label><input type="number" step="0.1" placeholder="7.2" value={newSource.ph} onChange={(e) => setNewSource({...newSource, ph: e.target.value})} /></div><div className="form-group"><label>Temp</label><input type="number" placeholder="28" value={newSource.temp} onChange={(e) => setNewSource({...newSource, temp: e.target.value})} /></div></div>
                  <div className="form-row"><div className="form-group"><label>DO</label><input type="number" step="0.1" placeholder="7.5" value={newSource.do} onChange={(e) => setNewSource({...newSource, do: e.target.value})} /></div><div className="form-group"><label>TDS</label><input type="number" placeholder="240" value={newSource.tds} onChange={(e) => setNewSource({...newSource, tds: e.target.value})} /></div></div>
                  <div className="modal-actions"><button type="button" className="cancel-btn" onClick={() => setShowAddForm(false)}>Cancel</button><button type="submit" className="submit-btn">Add Source</button></div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GISDashboard;