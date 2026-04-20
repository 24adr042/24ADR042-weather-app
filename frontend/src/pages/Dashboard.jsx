import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [city, setCity] = useState('Chennai');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchWeather = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setWeather({
      city, temp: Math.floor(Math.random()*15+25),
      feels: Math.floor(Math.random()*10+22),
      humidity: Math.floor(Math.random()*40+50),
      wind: Math.floor(Math.random()*20+5),
      desc: 'Partly Cloudy', emoji: '⛅',
      visibility: '10 km', pressure: '1012 hPa',
      uvIndex: Math.floor(Math.random()*10+1),
      dewPoint: Math.floor(Math.random()*5+18),
    });
    setLoading(false);
  };

  useEffect(() => { fetchWeather(); }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
      fontFamily: "'Poppins',sans-serif",
    }}>
      <style>{`input::placeholder{color:rgba(255,255,255,0.45);}`}</style>
      <Navbar />

      {/* ✅ paddingTop:80 — Navbar height ku space */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '80px 20px 40px' }}>

        {/* Search */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 25 }}>
          <input
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchWeather()}
            placeholder="🔍 Search city..."
            style={{
              flex: 1, padding: '15px 22px', borderRadius: 18,
              border: '1.5px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)', color: '#fff',
              fontSize: 15, outline: 'none'
            }}
          />
          <button onClick={fetchWeather} style={{
            padding: '15px 28px', borderRadius: 18, border: 'none',
            background: 'linear-gradient(90deg,#667eea,#764ba2)',
            color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer'
          }}>🔍 Search</button>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', color: '#fff', padding: 60, fontSize: 18 }}>
            ⏳ Loading weather...
          </div>
        )}

        {weather && !loading && (
          <>
            {/* Main card */}
            <div style={{
              background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)',
              borderRadius: 25, padding: '40px 35px', marginBottom: 20,
              border: '1px solid rgba(255,255,255,0.15)', textAlign: 'center'
            }}>
              <div style={{ fontSize: 80 }}>{weather.emoji}</div>
              <div style={{ color: '#fff', fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
                {weather.temp}°C
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 20, margin: '8px 0 6px' }}>
                {weather.desc}
              </div>
              <div style={{ color: '#a78bfa', fontSize: 22, fontWeight: 700 }}>
                📍 {weather.city}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 6 }}>
                Feels like {weather.feels}°C
              </div>
              <button onClick={() => navigate('/predict')} style={{
                marginTop: 20, padding: '10px 25px', borderRadius: 20, border: 'none',
                background: 'linear-gradient(90deg,#667eea,#a78bfa)',
                color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer'
              }}>🔮 Predict Tomorrow →</button>
            </div>

            {/* Stats grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 15
            }}>
              {[
                { label: 'Humidity',   value: `${weather.humidity}%`,  emoji: '💧' },
                { label: 'Wind Speed', value: `${weather.wind} km/h`,  emoji: '💨' },
                { label: 'Visibility', value: weather.visibility,      emoji: '👁️' },
                { label: 'Pressure',   value: weather.pressure,        emoji: '📊' },
                { label: 'UV Index',   value: weather.uvIndex,         emoji: '☀️' },
                { label: 'Dew Point',  value: `${weather.dewPoint}°C`, emoji: '🌡️' },
              ].map(s => (
                <div key={s.label} style={{
                  background: 'rgba(255,255,255,0.06)', borderRadius: 20,
                  padding: '22px 15px', textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <div style={{ fontSize: 30 }}>{s.emoji}</div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 20, margin: '6px 0 4px' }}>
                    {s.value}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}