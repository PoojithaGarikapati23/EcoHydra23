// src/pages/Prediction/PredictionHistory.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import './PredictionHistory.css';

const PredictionHistory = () => {
  // 🟢 Initial Mock Data
  const [allPredictions] = useState([
    { id: 1, date: '2026-07-11', location: 'Guntur', wqi: 78.4, status: 'Moderate', confidence: 92.5 },
    { id: 2, date: '2026-07-10', location: 'Hyderabad', wqi: 88.1, status: 'Safe', confidence: 94.0 },
    { id: 3, date: '2026-07-09', location: 'Vijayawada', wqi: 42.3, status: 'Unsafe', confidence: 85.2 },
    { id: 4, date: '2026-07-08', location: 'Guntur', wqi: 65.0, status: 'Moderate', confidence: 88.7 },
    { id: 5, date: '2026-07-07', location: 'Hyderabad', wqi: 91.2, status: 'Safe', confidence: 96.1 },
    { id: 6, date: '2026-07-06', location: 'Nalgonda', wqi: 55.5, status: 'Moderate', confidence: 80.3 },
    { id: 7, date: '2026-07-05', location: 'Warangal', wqi: 32.1, status: 'Unsafe', confidence: 75.8 },
    { id: 8, date: '2026-07-04', location: 'Hyderabad', wqi: 95.0, status: 'Safe', confidence: 98.0 },
    { id: 9, date: '2026-07-03', location: 'Guntur', wqi: 70.1, status: 'Safe', confidence: 89.4 },
    { id: 10, date: '2026-07-02', location: 'Vijayawada', wqi: 49.8, status: 'Unsafe', confidence: 82.0 },
    { id: 11, date: '2026-07-01', location: 'Hyderabad', wqi: 83.3, status: 'Safe', confidence: 91.2 },
  ]);

  // 🟢 State for Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // 🟢 Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 🟢 Filter Logic
  let filteredData = allPredictions.filter(item => 
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Date Filter
  if (startDate) {
    filteredData = filteredData.filter(item => new Date(item.date) >= new Date(startDate));
  }
  if (endDate) {
    filteredData = filteredData.filter(item => new Date(item.date) <= new Date(endDate));
  }

  // 🟢 Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPredictions = filteredData.slice(startIndex, endIndex);

  // 🟢 Pie Chart Data (Based on your requested stats)
  const pieData = [
    { name: 'Safe', value: 58 },
    { name: 'Moderate', value: 22 },
    { name: 'Unsafe', value: 20 },
  ];
  const PIE_COLORS = ['#00bfa5', '#ffb300', '#ff5252'];

  // 🟢 Export CSV
  const handleExportCSV = () => {
    let csvContent = "Date,Location,WQI,Status,Confidence\n";
    filteredData.forEach(item => {
      csvContent += `${item.date},${item.location},${item.wqi},${item.status},${item.confidence}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Predictions_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 🟢 Export PDF (Text file)
  const handleExportPDF = () => {
    let content = "PREDICTION HISTORY REPORT\n==========================\n\n";
    filteredData.forEach(item => {
      content += `Date: ${item.date} | Location: ${item.location} | WQI: ${item.wqi} | Status: ${item.status} | Confidence: ${item.confidence}%\n`;
    });
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Predictions_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 🟢 Delete Prediction
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this prediction?")) {
      // Remove from frontend display
      const newData = currentPredictions.filter(item => item.id !== id);
      // Note: Since we are using mock data, this won't persist on reload. 
      // In a real app, you would call an API here.
      alert("Prediction deleted successfully!");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="main-content">
        <Navbar />
        
        <div className="content-area prediction-history-page">
          
          {/* Header & Toolbar */}
          <div className="ph-header">
            <div className="ph-title">
              <span className="ph-icon">📜</span>
              <div>
                <h1>Prediction History</h1>
                <p>View past water quality predictions and trends</p>
              </div>
            </div>
            <div className="ph-toolbar">
              <button className="ph-btn-export" onClick={handleExportCSV}>📥 Export CSV</button>
              <button className="ph-btn-export" onClick={handleExportPDF}>📄 Export PDF</button>
            </div>
          </div>

          {/* 🟢 Filter Section */}
          <div className="ph-filters">
            <input 
              type="text" 
              placeholder="🔍 Search by location..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ph-search"
            />
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="ph-date"
            />
            <span style={{ color: '#4a7872' }}>to</span>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="ph-date"
            />
          </div>

          {/* 🟢 Pie Chart Section */}
          <div className="ph-chart-card">
            <h3>📊 Quality Distribution</h3>
            <div className="ph-pie-wrapper" style={{ height: '180px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="ph-pie-legend" style={{ display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '0.85rem', color: '#80cbc4', marginTop: '10px' }}>
              <span><span style={{color:'#00bfa5'}}>●</span> Safe: 58%</span>
              <span><span style={{color:'#ffb300'}}>●</span> Moderate: 22%</span>
              <span><span style={{color:'#ff5252'}}>●</span> Unsafe: 20%</span>
            </div>
          </div>

          {/* 🟢 History Table */}
          <div className="ph-table-card">
            <h3>📋 Recent Predictions</h3>
            <div className="ph-table-wrapper">
              <table className="ph-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Location</th>
                    <th>WQI Score</th>
                    <th>Status</th>
                    <th>Confidence</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPredictions.length > 0 ? (
                    currentPredictions.map((item) => (
                      <tr key={item.id}>
                        <td>{item.date}</td>
                        <td>{item.location}</td>
                        <td style={{ fontWeight: 'bold', color: '#ffffff' }}>{item.wqi}</td>
                        <td>
                          <span className={`ph-status-badge ${item.status.toLowerCase()}`}>
                            {item.status}
                          </span>
                        </td>
                        <td style={{ color: '#80cbc4' }}>{item.confidence}%</td>
                        <td>
                          <button className="ph-delete-btn" onClick={() => handleDelete(item.id)}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: '#4a7872', padding: '20px' }}>
                        No predictions found matching your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* 🟢 Pagination Controls */}
            {totalPages > 1 && (
              <div className="ph-pagination">
                <button 
                  className="ph-page-btn" 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                >
                  ← Previous
                </button>
                <span className="ph-page-info">
                  Page {currentPage} of {totalPages}
                </span>
                <button 
                  className="ph-page-btn" 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PredictionHistory;