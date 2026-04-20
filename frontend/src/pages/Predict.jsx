import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const weathers = [
  { emoji:'☀️', label:'Sunny',         temp:34, feels:36, humidity:42, wind:8,  chance:88, tip:'Perfect day! Stay hydrated and wear sunscreen 🧴' },
  { emoji:'⛅', label:'Partly Cloudy', temp:29, feels:31, humidity:60, wind:14, chance:72, tip:'Pleasant weather, carry shades just in case 🕶️' },
  { emoji:'🌧️', label:'Rainy',         temp:24, feels:22, humidity:88, wind:20, chance:79, tip:'Carry umbrella! Roads may be slippery ☂️' },
  { emoji:'⛈️', label:'Thunderstorm',  temp:22, feels:19, humidity:92, wind:35, chance:65, tip:'Stay indoors! Lightning risk is high 🏠' },
  { emoji:'🌤️', label:'Mostly Clear',  temp:32, feels:34, humidity:52, wind:10, chance:81, tip:'Great day for outdoor activities! 🌿' },
  { emoji:'🌫️', label:'Foggy',         temp:20, feels:18, humidity:95, wind:5,  chance:58, tip:'Drive carefully, visibility is low 🚗' },
];

export default function Predict() {
  const [city, setCity] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePredict = async () => {
    if (!city.trim()) return;
    setLoading(true); setResult(null);
    await new Promise(r => setTimeout(r, 1400));
    const w = weathers[Math.floor(Math.random() * weathers.length)];
    setResult({ ...w, city: city.trim() });
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',
      fontFamily: "'Poppins',sans-serif",
      position: 'relative', overflow: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');
        input::placeholder{color:rgba(255,255,255,0.4);}
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
      `}</style>
      <Navbar />

      {/* Background blobs */}
      <div style={{
        position:'absolute', width:350, height:350, borderRadius:'50%',
        background:'rgba(167,139,250,0.07)', top:-80, left:-80, pointerEvents:'none'
      }}/>
      <div style={{
        position:'absolute', width:250, height:250, borderRadius:'50%',
        background:'rgba(96,165,250,0.06)', bottom:-60, right:-40, pointerEvents:'none'
      }}/>

      <div style={{
        maxWidth: 520, margin: '0 auto',
        padding: '90px 20px 40px',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center',
        position: 'relative', zIndex: 1,
      }}>

        {/* Header */}
        <div style={{ fontSize: 64, marginBottom: 8, animation: 'pulse 3s ease-in-out infinite' }}>🔮</div>
        <h1 style={{ color: '#fff', fontWeight: 800, fontSize: 30, margin: '0 0 6px' }}>
          Weather Predictor
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 32, maxWidth: 340 }}>
          Enter any city and get a smart weather prediction instantly ✨
        </p>

        {/* Search box */}
        <div style={{ display: 'flex', gap: 10, width: '100%', marginBottom: 20 }}>
          <input
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handlePredict()}
            placeholder="🌍 City name... e.g. Chennai"
            style={{
              flex: 1, padding: '15px 20px', borderRadius: 16,
              border: '1.5px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.07)', color: '#fff',
              fontSize: 15, outline: 'none'
            }}
          />
          <button
            onClick={handlePredict}
            disabled={loading || !city.trim()}
            style={{
              padding: '15px 24px', borderRadius: 16, border: 'none',
              background: city.trim()
                ? 'linear-gradient(90deg,#667eea,#a78bfa)'
                : 'rgba(255,255,255,0.1)',
              color: '#fff', fontWeight: 700, fontSize: 15,
              cursor: city.trim() ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s'
            }}
          >
            {loading ? '...' : 'Predict'}
          </button>
        </div>

        {/* Quick cities */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 28 }}>
          {['Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Coimbatore', 'Hyderabad'].map(c => (
            <button key={c} onClick={() => setCity(c)} style={{
              padding: '7px 16px', borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.15)',
              background: city === c ? 'rgba(167,139,250,0.25)' : 'rgba(255,255,255,0.06)',
              color: city === c ? '#c4b5fd' : 'rgba(255,255,255,0.65)',
              fontSize: 13, cursor: 'pointer',
              border: city === c ? '1px solid rgba(167,139,250,0.5)' : '1px solid rgba(255,255,255,0.12)',
            }}>{c}</button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '30px 0' }}>
            <div style={{
              width: 48, height: 48, border: '3px solid rgba(255,255,255,0.1)',
              borderTop: '3px solid #a78bfa', borderRadius: '50%',
              margin: '0 auto 16px', animation: 'spin 0.7s linear infinite'
            }}/>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
              🔮 Predicting weather for <b style={{color:'#c4b5fd'}}>{city}</b>...
            </div>
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div style={{
            width: '100%',
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            borderRadius: 24, padding: '32px 28px',
            border: '1px solid rgba(167,139,250,0.35)',
            animation: 'fadeUp 0.5s ease forwards'
          }}>
            {/* Big weather display */}
            <div style={{ fontSize: 80, marginBottom: 6 }}>{result.emoji}</div>
            <div style={{ color: '#fff', fontSize: 28, fontWeight: 800 }}>{result.label}</div>
            <div style={{ color: '#a78bfa', fontSize: 16, margin: '4px 0 20px' }}>📍 {result.city}</div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
              {[
                { label: 'Temperature', value: `${result.temp}°C`,    emoji: '🌡️' },
                { label: 'Feels Like',  value: `${result.feels}°C`,   emoji: '🤔' },
                { label: 'Humidity',    value: `${result.humidity}%`, emoji: '💧' },
                { label: 'Wind Speed',  value: `${result.wind} km/h`, emoji: '💨' },
              ].map(s => (
                <div key={s.label} style={{
                  background: 'rgba(255,255,255,0.06)', borderRadius: 16,
                  padding: '16px 12px', textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}>
                  <div style={{ fontSize: 22 }}>{s.emoji}</div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 18, margin: '4px 0 2px' }}>
                    {s.value}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Confidence bar */}
            <div style={{ marginBottom: 16 }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 7
              }}>
                <span>Prediction Confidence</span>
                <span style={{ color: '#a78bfa', fontWeight: 700 }}>{result.chance}%</span>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.1)', borderRadius: 50, height: 8, overflow: 'hidden'
              }}>
                <div style={{
                  width: `${result.chance}%`, height: '100%', borderRadius: 50,
                  background: 'linear-gradient(90deg,#667eea,#a78bfa)',
                  transition: 'width 1.2s ease'
                }}/>
              </div>
            </div>

            {/* Tip */}
            <div style={{
              background: 'rgba(167,139,250,0.1)', borderRadius: 14, padding: '13px 18px',
              color: 'rgba(255,255,255,0.8)', fontSize: 14,
              border: '1px solid rgba(167,139,250,0.2)'
            }}>
              💡 {result.tip}
            </div>

            {/* Try again */}
            <button onClick={() => { setResult(null); setCity(''); }} style={{
              marginTop: 18, padding: '11px 28px', borderRadius: 20, border: 'none',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer'
            }}>🔄 Try Another City</button>
          </div>
        )}

        {/* Back button */}
        <button onClick={() => navigate('/dashboard')} style={{
          marginTop: 24, padding: '10px 22px', borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.15)',
          background: 'transparent', color: 'rgba(255,255,255,0.5)',
          fontSize: 13, cursor: 'pointer'
        }}>← Back to Dashboard</button>
      </div>
    </div>
  );
}