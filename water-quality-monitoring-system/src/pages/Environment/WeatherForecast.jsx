import React from 'react'

const WeatherForecast = () => {
  const forecast = [
    { day: 'Today', temp: '26°C', condition: 'Partly Cloudy', rain: '10%' },
    { day: 'Tomorrow', temp: '24°C', condition: 'Light Rain', rain: '60%' },
    { day: 'Wednesday', temp: '22°C', condition: 'Heavy Rain', rain: '80%' },
    { day: 'Thursday', temp: '25°C', condition: 'Cloudy', rain: '30%' },
    { day: 'Friday', temp: '28°C', condition: 'Sunny', rain: '5%' },
  ]

  return (
    <div className="page-card">
      <h1 className="page-title">Weather Forecast</h1>
      <p className="page-subtitle">5-day weather forecast</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {forecast.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.8rem 1.2rem',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '10px',
            border: '1px solid rgba(64,224,208,0.06)'
          }}>
            <div style={{ fontWeight: 600, color: '#b0e0e0', width: '100px' }}>{item.day}</div>
            <div style={{ color: '#b0f0f0', width: '80px' }}>{item.temp}</div>
            <div style={{ color: '#8ab4b4', flex: 1 }}>{item.condition}</div>
            <div style={{ color: '#6a9e9e', width: '60px' }}>Rain: {item.rain}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,180,50,0.05)', borderRadius: '12px', border: '1px solid rgba(255,180,50,0.1)' }}>
        <p style={{ color: '#f5c542' }}>⚠️ Weather Alert: Heavy rainfall expected on Wednesday. Please take precautions.</p>
      </div>
    </div>
  )
}

export default WeatherForecast