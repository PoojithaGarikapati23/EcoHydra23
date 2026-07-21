// src/pages/Admin/AdminDashboard.jsx
import React from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar'; // We'll create this next
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar 
} from 'recharts';
import './AdminDashboard.css';

const AdminDashboard = () => {
  // Mock Data for System Activity (Monthly)
  const activityData = [
    { month: 'Jan', users: 30, readings: 40 },
    { month: 'Feb', users: 45, readings: 35 },
    { month: 'Mar', users: 50, readings: 55 },
    { month: 'Apr', users: 55, readings: 50 },
    { month: 'May', users: 60, readings: 65 },
    { month: 'Jun', users: 70, readings: 75 },
  ];

  // Mock Data for Alerts by Month
  const alertsData = [
    { month: 'Jan', alerts: 12 },
    { month: 'Feb', alerts: 8 },
    { month: 'Mar', alerts: 15 },
    { month: 'Apr', alerts: 6 },
    { month: 'May', alerts: 10 },
    { month: 'Jun', alerts: 18 },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Admin Dashboard</h2>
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

        {/* Stats Cards Grid */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card admin-teal">
            <div className="admin-stat-left">
              <span className="admin-stat-label">TOTAL USERS</span>
              <span className="admin-stat-value">156</span>
              <span className="admin-stat-growth">↑ 8% from last week</span>
            </div>
            <div className="admin-stat-icon">👥</div>
          </div>

          <div className="admin-stat-card admin-blue">
            <div className="admin-stat-left">
              <span className="admin-stat-label">READINGS</span>
              <span className="admin-stat-value">1</span>
              <span className="admin-stat-growth">↑ 15% from last week</span>
            </div>
            <div className="admin-stat-icon">💧</div>
          </div>

          <div className="admin-stat-card admin-cyan">
            <div className="admin-stat-left">
              <span className="admin-stat-label">PREDICTIONS</span>
              <span className="admin-stat-value">1</span>
              <span className="admin-stat-growth">↑ 12% from last week</span>
            </div>
            <div className="admin-stat-icon">📈</div>
          </div>

          <div className="admin-stat-card admin-orange">
            <div className="admin-stat-left">
              <span className="admin-stat-label">ACTIVE ALERTS</span>
              <span className="admin-stat-value">1</span>
              <span className="admin-stat-growth">↑ 10% from last week</span>
            </div>
            <div className="admin-stat-icon">⚠️</div>
          </div>

          <div className="admin-stat-card admin-green">
            <div className="admin-stat-left">
              <span className="admin-stat-label">REPORTS</span>
              <span className="admin-stat-value">1</span>
              <span className="admin-stat-growth">↑ 5% from last week</span>
            </div>
            <div className="admin-stat-icon">📄</div>
          </div>

          <div className="admin-stat-card admin-dark">
            <div className="admin-stat-left">
              <span className="admin-stat-label">FEEDBACKS</span>
              <span className="admin-stat-value">1</span>
              <span className="admin-stat-growth">↑ 20% from last week</span>
            </div>
            <div className="admin-stat-icon">💬</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="admin-charts-grid">
          {/* Chart 1: System Activity (Area/Line Chart) */}
          <div className="admin-chart-card">
            <h3>System Activity (Monthly)</h3>
            <div className="admin-chart-wrapper">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a3a35" />
                  <XAxis dataKey="month" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}} />
                  <Area type="monotone" dataKey="users" stroke="#4caf50" fill="rgba(76, 175, 80, 0.2)" name="Users" />
                  <Area type="monotone" dataKey="readings" stroke="#00bcd4" fill="rgba(0, 188, 212, 0.2)" name="Readings" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Alerts by Month (Bar Chart) */}
          <div className="admin-chart-card">
            <h3>Alerts by Month</h3>
            <div className="admin-chart-wrapper">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={alertsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a3a35" vertical={false} />
                  <XAxis dataKey="month" tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#80cbc4'}} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{backgroundColor: '#0a2a25', border: '1px solid #1a3a35', borderRadius: '8px', color: '#fff'}} />
                  <Bar dataKey="alerts" fill="#ffb300" barSize={35} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;