import React from 'react'
import { FaCloudRain, FaExclamationTriangle, FaBell, FaMapMarkerAlt } from 'react-icons/fa'

const RainfallAlerts = () => {
  const alerts = [
    { region: 'Zone A', level: 'High', rainfall: '45.2mm', risk: 'Flood Risk', time: 'Now' },
    { region: 'Zone B', level: 'Moderate', rainfall: '28.7mm', risk: 'Watch', time: '1 hour ago' },
    { region: 'Zone C', level: 'Low', rainfall: '12.3mm', risk: 'Normal', time: '3 hours ago' },
  ]

  return (
    <div className="page-card">
      <h1 className="page-title">Rainfall Alerts & Flood Risk</h1>
      <p className="page-subtitle">Real-time rainfall monitoring and flood risk assessment</p>

      <div className="grid-3">
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <FaCloudRain style={{ color: '#3dd0d0', fontSize: '1.5rem' }} />
            <div>
              <div className="stat-label">Total Rainfall (24h)</div>
              <div className="stat-value">86.2 mm</div>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <FaExclamationTriangle style={{ color: '#f5c542', fontSize: '1.5rem' }} />
            <div>
              <div className="stat-label">Active Alerts</div>
              <div className="stat-value">3</div>
              <div className="stat-change">2 high priority</div>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <FaBell style={{ color: '#5dd0d0', fontSize: '1.5rem' }} />
            <div>
              <div className="stat-label">Forecast</div>
              <div className="stat-value" style={{ fontSize: '1.2rem' }}>Heavy Rain</div>
              <div className="stat-change">Next 48 hours</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ color: '#b0f0f0', marginBottom: '1rem' }}>Regional Alerts</h3>
        {alerts.map((alert, index) => (
          <div key={index} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem',
            marginBottom: '0.8rem',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '12px',
            border: `1px solid rgba(${alert.level === 'High' ? '255,80,80' : alert.level === 'Moderate' ? '255,180,50' : '0,200,150'},0.15)`
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaMapMarkerAlt style={{ color: '#5a7e7e' }} />
              <div>
                <div style={{ fontWeight: 600, color: '#b0e0e0' }}>{alert.region}</div>
                <div style={{ fontSize: '0.8rem', color: '#6a9e9e' }}>{alert.rainfall} · {alert.time}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className={`badge-${alert.level === 'High' ? 'danger' : alert.level === 'Moderate' ? 'warning' : 'success'}`}>
                {alert.risk}
              </span>
              <FaBell style={{ color: alert.level === 'High' ? '#ff7a7a' : '#5a7e7e' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RainfallAlerts