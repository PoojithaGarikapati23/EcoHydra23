// src/pages/Reports/Reports.jsx
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './Reports.css';

const Reports = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [viewingReport, setViewingReport] = useState(null);

  // Mock Data for Reports
  const [reportsData, setReportsData] = useState([
    {
      id: 1,
      type: 'Weather',
      date: '11/07/2026',
      title: 'Water Quality Monitoring Weather Impact Report: Hyderabad, India',
      description: `An analysis of how current meteorological conditions in Hyderabad, specifically high ambient temperatures and recent sporadic pre-monsoon precipitation, are influencing local water body health and monitoring system data accuracy. Average ambient temperature: 38 degrees Celsius; Humidity levels: 22 percent; Wind speed: 12 km/h; Rainfall deficit: 15 percent compared to seasonal average; Surface evaporation rate: 6mm per day. Findings: Elevated temperatures are accelerating the concentration of Total Dissolved Solids (TDS) in Hussain Sagar and local lakes due to high evaporation rates. Low humidity and high heat are triggering rapid algae blooms in shallow water bodies. Sensor drift has been observed at telemtry stations due to intense solar radiation affecting probe calibration stability. Recommendations: Increase the frequency of automatic sensor calibration to account for thermal expansion and drift. Implement real-time evaporation compensation algorithms in monitoring software. Schedule manual water sampling during cooler early morning hours to maintain sample integrity and prevent thermal degradation of organic markers.`,
      status: 'Generated'
    },
    {
      id: 2,
      type: 'Weather',
      date: '11/07/2026',
      title: 'Water Quality and Meteorological Impact Report: Hyderabad, India',
      description: `This report examines the correlation between current meteorological conditions and water quality parameters across major reservoirs and urban supply zones in Hyderabad, focusing on the impact of pre-monsoon heat and urban runoff. Average Ambient Temperature: 38°C; Humidity: 22%; Dissolved Oxygen (DO) levels in Hussainsagar: 2.1 mg/L; pH levels across municipal zones: 7.4 (Average); Turbidity increase: 12% due to dust storms. Findings: Rising temperatures are causing increased evaporation in reservoirs, leading to higher solute concentrations. Low humidity levels have increased suspended particulate matter, which settles into water storage systems. DO levels in stagnant water bodies have dropped below the aquatic life sustainability threshold. Recommendations: Implement real-time sensor calibration during high-heat events; Increase aeration processes in urban reservoirs; Initiate targeted water filtration maintenance for zones adjacent to high-dust industrial corridors.`,
      status: 'Generated'
    },
    {
      id: 3,
      type: 'Water Quality',
      date: '11/07/2026',
      title: 'Hyderabad Water Quality Monitoring Report: Q3 2023',
      description: `This report provides an analysis of water samples collected from various sources across Hyderabad, including municipal supplies, borewells, and the Musi River, highlighting current contamination levels and infrastructure needs. Average pH levels recorded at 7.4; Total Dissolved Solids (TDS) in residential zones averaged 450 mg/L; Bacterial contamination detected in 12% of sampled borewell points; 95% of municipal water treated via centralized chlorination plants. Findings: Significant variance in water quality between IT corridors and older residential districts. While municipal supply generally meets BIS standards, widespread reliance on unmonitored private borewells has led to localized instances of groundwater contamination, primarily heavy metal leaching and coliform bacteria. Recommendations: Implement real-time IoT-based water quality sensors in critical distribution hubs; Launch public awareness campaigns regarding household-level water purification; Increase frequency of groundwater testing in peri-urban areas; Upgrade legacy piping infrastructure to mitigate secondary contamination during transit.`,
      status: 'Generated'
    }
  ]);

  // 🟢 Handle opening the Create Modal
  const handleOpenModal = (category) => {
    setSelectedCategory(category);
    setShowModal(true);
  };

  // 🟢 Handle creating a new report
  const handleCreateReport = (e) => {
    e.preventDefault();
    const newReport = {
      id: reportsData.length + 1,
      type: selectedCategory,
      date: new Date().toLocaleDateString(),
      title: `New ${selectedCategory} Report`,
      description: `This is a newly generated ${selectedCategory} report based on the latest data.`,
      status: 'Generated'
    };
    setReportsData([newReport, ...reportsData]);
    setShowModal(false);
  };

  // 🟢 Handle Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this report?")) {
      setReportsData(reportsData.filter(report => report.id !== id));
      if (viewingReport && viewingReport.id === id) {
        setViewingReport(null);
      }
    }
  };

  // 🟢 Handle Download (Simulates PDF/CSV download)
  const handleDownload = (report) => {
    const element = document.createElement('a');
    const fileContent = `Title: ${report.title}\n\nDescription:\n${report.description}`;
    const file = new Blob([fileContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${report.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // 🟢 Handle View
  const handleView = (report) => {
    setViewingReport(report);
  };

  // 🟢 🆕 Handle Download PDF (Dummy function)
  const handleDownloadPDF = () => {
    alert("📄 PDF download initiated...");
  };

  // 🟢 🆕 Handle Download Excel (Dummy function)
  const handleDownloadExcel = () => {
    alert("📊 Excel file download initiated...");
  };

  // 🟢 🆕 Handle Share (Copies a fake link to clipboard)
  const handleShare = () => {
    const dummyLink = "https://ecohydra.com/reports/123";
    navigator.clipboard.writeText(dummyLink);
    alert("🔗 Report link copied to clipboard!");
  };

  // 🟢 🆕 Handle Print
  const handlePrint = () => {
    window.print();
  };

  // Filter Logic
  const filteredReports = activeFilter === 'All' 
    ? reportsData 
    : reportsData.filter(report => report.type === activeFilter);

  const reportCategories = ['Water Quality', 'Weather', 'Prediction', 'Analytics', 'Smart Module', 'Custom'];
  const filterPills = ['All', 'Water Quality', 'Weather', 'Prediction', 'Analytics', 'Smart Module', 'Custom'];

  return (
    <div className="dashboard-layout reports-dark-theme">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="content-area reports-page">
          
          {/* Header */}
          <div className="reports-header">
            <div className="reports-title">
              <div className="reports-logo">📄</div>
              <div>
                <h1>Reports & Analytics</h1>
                <p>Generate and manage environmental reports</p>
              </div>
            </div>
          </div>

          {/* 🟢 TOP ACTION BUTTONS */}
          <div className="top-action-buttons">
            <button className="top-action-btn pdf" onClick={handleDownloadPDF}>📄 Download PDF</button>
            <button className="top-action-btn excel" onClick={handleDownloadExcel}>📊 Download Excel</button>
            <button className="top-action-btn share" onClick={handleShare}>🔗 Share</button>
            <button className="top-action-btn print" onClick={handlePrint}>🖨️ Print</button>
          </div>

          {/* Create New Report Cards */}
          <div className="create-report-grid">
            {reportCategories.map((category, index) => (
              <div 
                key={index} 
                className="create-card"
                onClick={() => handleOpenModal(category)}
              >
                <span className="plus-icon">+</span>
                <span className="card-label">{category}</span>
              </div>
            ))}
          </div>

          {/* Filter Pills */}
          <div className="filter-pills-reports">
            {filterPills.map((pill) => (
              <button 
                key={pill}
                className={`pill-report ${activeFilter === pill ? 'active' : ''}`}
                onClick={() => setActiveFilter(pill)}
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Reports List */}
          <div className="reports-list">
            {filteredReports.map((report) => (
              <div key={report.id} className="report-card">
                
                <div className="report-top">
                  <div className="report-type-badge">
                    <span className="dot"></span> {report.type}
                  </div>
                  <span className="report-date">{report.date}</span>
                </div>

                <h3 className="report-title">{report.title}</h3>
                <p className="report-desc">{report.description}</p>

                <div className="report-bottom">
                  <span className="report-status">{report.status}</span>
                  <div className="report-actions">
                    <button className="action-icon" onClick={() => handleView(report)} title="View">👁</button>
                    <button className="action-icon" onClick={() => handleDownload(report)} title="Download">📥</button>
                    <button className="action-icon" onClick={() => handleDelete(report.id)} title="Delete">🗑</button>
                    <button className="action-icon" onClick={() => handleShare()} title="Share">🔗</button>
                    <button className="action-icon" onClick={() => handlePrint()} title="Print">🖨️</button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Create Report Modal */}
          {showModal && (
            <div className="modal-overlay-reports" onClick={() => setShowModal(false)}>
              <div className="modal-content-reports" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>Create New {selectedCategory} Report</h2>
                  <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                </div>
                <form onSubmit={handleCreateReport} className="modal-form">
                  <div className="form-group">
                    <label>Report Title</label>
                    <input type="text" placeholder={`Enter ${selectedCategory} report title...`} required />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea rows="4" placeholder="Describe the report content..." required></textarea>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="modal-btn-close" onClick={() => setShowModal(false)}>Cancel</button>
                    <button type="submit" className="modal-btn-download">✨ Generate Report</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* View Report Modal */}
          {viewingReport && (
            <div className="modal-overlay-reports" onClick={() => setViewingReport(null)}>
              <div className="modal-content-reports" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>{viewingReport.title}</h2>
                  <button className="modal-close" onClick={() => setViewingReport(null)}>✕</button>
                </div>
                <div className="modal-body">
                  <p><strong>Type:</strong> {viewingReport.type}</p>
                  <p><strong>Date:</strong> {viewingReport.date}</p>
                  <div className="modal-desc">
                    <h4>Full Description:</h4>
                    <p>{viewingReport.description}</p>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="modal-btn-download" onClick={() => { handleDownload(viewingReport); setViewingReport(null); }}>📥 Download</button>
                  <button className="modal-btn-close" onClick={() => setViewingReport(null)}>Close</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Reports;