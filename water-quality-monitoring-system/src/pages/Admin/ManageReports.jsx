// src/pages/Admin/ManageReports.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './ManageReports.css';

const ManageReports = () => {
  // Mock Data for Reports
  const [reports, setReports] = useState([
    {
      id: 1,
      title: 'Water Quality Monitoring Weather Impact Report: Hyderabad, India',
      type: 'Weather',
      status: 'Generated',
      period: '11/07/2026'
    },
    {
      id: 2,
      title: 'Water Quality and Meteorological Impact Report: Hyderabad, India',
      type: 'Weather',
      status: 'Generated',
      period: '11/07/2026'
    },
    {
      id: 3,
      title: 'Hyderabad Water Quality Monitoring Report: Q3 2023',
      type: 'Water Quality',
      status: 'Generated',
      period: '11/07/2026'
    }
  ]);

  // 🟢 Handle Delete Report
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this report?")) {
      setReports(reports.filter(report => report.id !== id));
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Manage Reports</h2>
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

        <div className="manage-reports-content">
          
          {/* Header Section */}
          <div className="mr-header">
            <div className="mr-header-left">
              <div className="mr-icon-box">📄</div>
              <div>
                <h3>Manage Reports</h3>
                <p>{reports.length} reports generated</p>
              </div>
            </div>
          </div>

          {/* Reports Table */}
          <div className="mr-table-wrapper">
            <table className="mr-table">
              <thead>
                <tr>
                  <th className="col-title">Title</th>
                  <th className="col-type">Type</th>
                  <th className="col-status">Status</th>
                  <th className="col-period">Period</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td className="col-title">{report.title}</td>
                    <td className="col-type">
                      <span className="mr-type-badge">{report.type}</span>
                    </td>
                    <td className="col-status">
                      <span className="mr-status-badge">{report.status}</span>
                    </td>
                    <td className="col-period">{report.period}</td>
                    <td className="col-actions">
                      <button className="mr-delete-btn" onClick={() => handleDelete(report.id)}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {reports.length === 0 && (
              <div className="mr-empty-state">
                <p>No reports generated yet.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ManageReports;