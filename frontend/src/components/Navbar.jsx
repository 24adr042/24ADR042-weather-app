import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('userName');

  const logout = () => { localStorage.clear(); navigate('/'); };

  const links = token
    ? [
        { path: '/dashboard', label: '🌤️ Dashboard' },
        { path: '/forecast',  label: '📅 Forecast' },
        { path: '/predict',   label: '🔮 Predict' },
        { path: '/about',     label: 'ℹ️ About' },
      ]
    : [
        { path: '/',       label: '🏠 Home' },
        { path: '/about',  label: 'ℹ️ About' },
        { path: '/login',  label: '🔑 Login' },
        { path: '/signup', label: '🌸 Sign Up' },
      ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.12)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      padding: '12px 30px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 10,
    }}>
      <div onClick={() => navigate('/')} style={{
        color: '#fff', fontWeight: 800, fontSize: 20, cursor: 'pointer',
        textShadow: '0 2px 8px rgba(0,0,0,0.2)'
      }}>🌤️ WeatherLy</div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {links.map(l => (
          <button key={l.path} onClick={() => navigate(l.path)} style={{
            padding: '8px 16px', borderRadius: 20, border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
            background: location.pathname === l.path
              ? 'rgba(255,255,255,0.35)'
              : 'rgba(255,255,255,0.12)',
            color: '#fff',
          }}>{l.label}</button>
        ))}
        {token && (
          <>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>👋 {name}</span>
            <button onClick={logout} style={{
              padding: '8px 16px', borderRadius: 20, border: 'none',
              background: '#ff6b6b', color: '#fff', fontWeight: 600,
              fontSize: 13, cursor: 'pointer'
            }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}