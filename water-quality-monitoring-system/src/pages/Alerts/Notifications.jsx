import React from 'react'
import { FaBell, FaCheck, FaTimes } from 'react-icons/fa'

const Notifications = () => {
  const notifications = [
    { id: 1, title: 'Weather Alert', message: 'Heavy rainfall expected in Zone A', time: '10 minutes ago', read: false },
    { id: 2, title: 'Water Quality Update', message: 'Zone C water quality improved to Good', time: '1 hour ago', read: false },
    { id: 3, title: 'System Notification', message: 'ML model updated successfully', time: '3 hours ago', read: true },
    { id: 4, title: 'Alert', message: 'Pipe leak detected in Sector 7', time: '5 hours ago', read: false },
  ]

  return (
    <div className="page-card">
      <h1 className="page-title">Notifications</h1>
      <p className="page-subtitle">All system notifications and alerts</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Mark All Read</button>
        <button className="btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Clear All</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {notifications.map((notif) => (
          <div key={notif.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem',
            background: notif.read ? 'rgba(255,255,255,0.02)' : 'rgba(64,224,208,0.05)',
            borderRadius: '12px',
            border: `1px solid ${notif.read ? 'rgba(64,224,208,0.06)' : 'rgba(64,224,208,0.15)'}`
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaBell style={{ color: notif.read ? '#5a7e7e' : '#f5c542' }} />
              <div>
                <div style={{ fontWeight: 600, color: '#b0e0e0' }}>{notif.title}</div>
                <div style={{ fontSize: '0.85rem', color: '#6a9e9e' }}>{notif.message}</div>
                <div style={{ fontSize: '0.7rem', color: '#5a7e7e' }}>{notif.time}</div>
              </div>
            </div>
            <div>
              {!notif.read && <span className="badge-warning">New</span>}
              <FaCheck style={{ color: '#5a7e7e', marginLeft: '0.5rem', cursor: 'pointer' }} />
              <FaTimes style={{ color: '#5a7e7e', marginLeft: '0.5rem', cursor: 'pointer' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Notifications