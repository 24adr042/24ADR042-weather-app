import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#667eea 0%,#764ba2 40%,#f093fb 80%,#4facfe 100%)',
      fontFamily: "'Poppins',sans-serif",
      position: 'relative', overflow: 'hidden',
    }}>
      <Navbar />

      {/* Floating blobs */}
      <div style={{
        position:'absolute', width:400, height:400, borderRadius:'50%',
        background:'rgba(255,255,255,0.08)', top:-100, left:-100,
        animation:'float 7s ease-in-out infinite'
      }}/>
      <div style={{
        position:'absolute', width:300, height:300, borderRadius:'50%',
        background:'rgba(255,255,255,0.06)', bottom:-80, right:-80,
        animation:'float 9s ease-in-out infinite reverse'
      }}/>
      <div style={{
        position:'absolute', width:200, height:200, borderRadius:'50%',
        background:'rgba(255,255,255,0.05)', top:'40%', right:'15%',
        animation:'float 5s ease-in-out infinite'
      }}/>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-25px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Hero */}
      <div style={{
        display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        minHeight:'100vh', textAlign:'center', padding:'100px 20px 40px',
        position:'relative', zIndex:1,
        animation:'fadeUp 0.8s ease forwards'
      }}>
        <div style={{fontSize:90, marginBottom:10, filter:'drop-shadow(0 8px 20px rgba(0,0,0,0.2))'}}>🌤️</div>
        <h1 style={{
          color:'#fff', fontSize:'clamp(36px,6vw,64px)',
          fontWeight:800, margin:'10px 0 5px',
          textShadow:'0 4px 20px rgba(0,0,0,0.2)'
        }}>WeatherLy</h1>
        <p style={{color:'rgba(255,255,255,0.85)', fontSize:'clamp(14px,2vw,18px)', marginBottom:10}}>
          Your cute & smart weather companion ☁️✨
        </p>
        <p style={{color:'rgba(255,255,255,0.65)', fontSize:14, marginBottom:40, maxWidth:400}}>
          Real-time forecasts, AI predictions, and beautiful weather insights — all in one place.
        </p>

        <div style={{display:'flex', gap:15, flexWrap:'wrap', justifyContent:'center', marginBottom:50}}>
          <button onClick={()=>navigate('/signup')} style={{
            padding:'16px 40px', borderRadius:50, border:'none',
            background:'#fff', color:'#764ba2', fontWeight:800,
            fontSize:16, cursor:'pointer',
            boxShadow:'0 10px 30px rgba(0,0,0,0.2)',
            transition:'transform 0.2s'
          }}
          onMouseOver={e=>e.target.style.transform='scale(1.05)'}
          onMouseOut={e=>e.target.style.transform='scale(1)'}
          >🌸 Get Started Free</button>
          <button onClick={()=>navigate('/login')} style={{
            padding:'16px 40px', borderRadius:50,
            border:'2px solid rgba(255,255,255,0.7)',
            background:'transparent', color:'#fff',
            fontWeight:700, fontSize:16, cursor:'pointer',
            transition:'transform 0.2s'
          }}
          onMouseOver={e=>e.target.style.transform='scale(1.05)'}
          onMouseOut={e=>e.target.style.transform='scale(1)'}
          >🔑 Login</button>
        </div>

        {/* Feature cards */}
        <div style={{display:'flex', gap:15, flexWrap:'wrap', justifyContent:'center', maxWidth:700}}>
          {[
            {emoji:'🌡️', title:'Live Temp', desc:'Real-time temperature updates'},
            {emoji:'🌧️', title:'Rain Alerts', desc:'Never get caught in the rain'},
            {emoji:'🔮', title:'AI Predict', desc:'Smart weather predictions'},
            {emoji:'💨', title:'Wind Speed', desc:'Detailed wind analysis'},
          ].map(f=>(
            <div key={f.title} style={{
              background:'rgba(255,255,255,0.15)',
              backdropFilter:'blur(15px)',
              borderRadius:20, padding:'20px 22px',
              border:'1px solid rgba(255,255,255,0.25)',
              textAlign:'center', minWidth:140,
            }}>
              <div style={{fontSize:32, marginBottom:6}}>{f.emoji}</div>
              <div style={{color:'#fff', fontWeight:700, fontSize:14}}>{f.title}</div>
              <div style={{color:'rgba(255,255,255,0.65)', fontSize:11, marginTop:3}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}