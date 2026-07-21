// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public Pages
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminLogin from './pages/Auth/AdminLogin';
import ForgotPassword from './pages/Auth/ForgotPassword';

// User Dashboard
import UserDashboard from './pages/Dashboard/UserDashboard';

// Prediction
import WaterQualityPrediction from './pages/Prediction/WaterQualityPrediction';
import PredictionHistory from './pages/Prediction/PredictionHistory';

// Weather
import WeatherMonitoring from './pages/Environment/WeatherMonitoring';

// GIS
import GISDashboard from './pages/GIS/GISDashboard';

// Smart Modules
import SmartModules from './pages/SmartModules/SmartModules';

// Reports
import Reports from './pages/Reports/Reports';

// Notifications
import Notifications from './pages/Notifications/Notifications';

// Feedback
import Feedback from './pages/Feedback/Feedback';

// Profile & Settings
import Profile from './pages/Profile/Profile';
import Settings from './pages/Profile/Settings';

// ✅ ADMIN IMPORTS (Uncommented & Correct)
import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageUsers from './pages/Admin/ManageUsers';

import Analytics from './pages/Admin/Analytics';

import ManageAlerts from './pages/Admin/ManageAlerts';

import ManageReports from './pages/Admin/ManageReports';

import FeedbackManagement from './pages/Admin/FeedbackManagement';

import AdminSettings from './pages/Admin/Settings';

import AdminProfile from './pages/Admin/Profile';

import './styles/global.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* User Dashboard Routes */}
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/dashboard/prediction" element={<WaterQualityPrediction />} />
        <Route path="/dashboard/prediction/history" element={<PredictionHistory />} />
        <Route path="/dashboard/weather" element={<WeatherMonitoring />} />
        <Route path="/dashboard/gis" element={<GISDashboard />} />
        <Route path="/dashboard/smart-modules" element={<SmartModules />} />
        <Route path="/dashboard/reports" element={<Reports />} />
        <Route path="/dashboard/notifications" element={<Notifications />} />
        <Route path="/dashboard/feedback" element={<Feedback />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/settings" element={<Settings />} />

        {/* ✅ CORRECT ADMIN ROUTES */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-dashboard/users" element={<ManageUsers />} />

        <Route path="/admin-dashboard/analytics" element={<Analytics />} />

        <Route path="/admin-dashboard/manage-alerts" element={<ManageAlerts />} />
        <Route path="/admin-dashboard/manage-reports" element={<ManageReports />} />
        <Route path="/admin-dashboard/feedback" element={<FeedbackManagement />} />
        <Route path="/admin-dashboard/settings" element={<AdminSettings />} />

        <Route path="/admin-dashboard/profile" element={<AdminProfile />} />

      </Routes>
    </Router>
  );
}

export default App;