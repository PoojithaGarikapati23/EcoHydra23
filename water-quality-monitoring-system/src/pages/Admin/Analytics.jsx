// src/pages/Admin/Analytics.jsx
import React from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';
import './Analytics.css';

const Analytics = () => {
  // 🟢 Data for Stacked Bar Chart (Monthly Quality)
  const qualityData = [
    { month: 'Jan', safe: 70, moderate: 20, unsafe: 10 },
    { month: 'Feb', safe: 65, moderate: 25, unsafe: 10 },
    { month: 'Mar', safe: 75, moderate: 15, unsafe: 10 },
    { month: 'Apr', safe: 75, moderate: 18, unsafe: 7 },
    { month: 'May', safe: 68, moderate: 22, unsafe: 10 },
    { month: 'Jun', safe: 60, moderate: 30, unsafe: 10 },
  ];

  // 🟢 Data for Donut Chart (Water Source Distribution)
  const sourceData = [
    { name: 'River', value: 35 },
    { name: 'Lake', value: 25 },
    { name: 'Groundwater', value: 20 },
    { name: 'Reservoir', value: 15 },
    { name: 'Tap Water', value: 5 },
  ];
  const SOURCE_COLORS = ['#2ecc71', '#00bcd4', '#9b59b6', '#8e44ad', '#f39c12'];

  // 🟢 Data for Radar Chart (Parameter Quality)
  const radarData = [
    { parameter: 'pH', value: 85 },
    { parameter: 'DO', value: 78 },
    { parameter: 'BOD', value: 70 },
    { parameter: 'TDS', value: 92 },
    { parameter: 'Turbidity', value: 65 },
    { parameter: 'Nitrate', value: 80 },
  ];

  // 🟢 Data for ML Model Accuracy (Horizontal Bar)
  const mlData = [
    { model: 'Ensemble', accuracy: 96 },
    { model: 'RF', accuracy: 89 },
    { model: 'XGBoost', accuracy: 92 },
    { model: 'LSTM', accuracy: 94 },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Analytics</h2>
          <div className="admin-nav-right">
            <div className="admin-search-box">
              <span>🔍</span>
              <input type="text" placeholder="Search..." />
            </div>
            <span className="admin-bell">🔔</span>
            <div className="admin-profile">
              <div className="admin-avatar">👤</div>
              <span>Haritha Ch</span>
            </div>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="analytics-grid">
          
          {/* 1. Stacked Bar Chart (Top Left) */}
          <div className="analytics-card stacked-chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={qualityData}>
                  <CartesianGrid stroke="#1a3a35" vertical={false} />
                  <XAxis dataKey="month" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}}
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  />
                  <Bar dataKey="safe" stackId="a" fill="#2ecc71" barSize={30} />
                  <Bar dataKey="moderate" stackId="a" fill="#ffb300" />
                  <Bar dataKey="unsafe" stackId="a" fill="#ff5252" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. Donut Chart (Top Right) */}
          <div className="analytics-card donut-chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={sourceData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={50} 
                    outerRadius={80} 
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SOURCE_COLORS[index % SOURCE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    align="center" 
                    iconType="circle" 
                    wrapperStyle={{color: '#80cbc4', fontSize: '0.75rem', paddingTop: '10px'}}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. Radar Chart (Bottom Left) */}
          <div className="analytics-card radar-chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#1a3a35" />
                  <PolarAngleAxis dataKey="parameter" tick={{fill: '#80cbc4', fontSize: '0.8rem'}} />
                  <Radar name="Quality" dataKey="value" stroke="#00bcd4" fill="#00bcd4" fillOpacity={0.3} />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 4. ML Model Accuracy (Bottom Right) */}
          <div className="analytics-card ml-chart-card">
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mlData} layout="vertical">
                  <CartesianGrid stroke="#1a3a35" horizontal={false} />
                  <XAxis type="number" domain={[80, 100]} tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <YAxis dataKey="model" type="category" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} width={80} />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}}
                    formatter={(value) => [`${value}%`, 'Accuracy']}
                  />
                  <Bar dataKey="accuracy" fill="#00bcd4" barSize={25} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Analytics;