import Navbar from '../components/Navbar';

const team = [
  {emoji:'🌤️', name:'WeatherLy App', role:'Smart Weather Platform', desc:'Built with React + Node.js + MongoDB'},
  {emoji:'⚡', name:'Real-time Data', role:'Live Weather Updates',    desc:'OpenWeatherMap API integration'},
  {emoji:'🔮', name:'AI Predict',    role:'Smart Predictions',        desc:'Machine learning weather forecasts'},
];

export default function About() {
  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
      fontFamily:"'Poppins',sans-serif", padding:'90px 20px 40px'
    }}>
      <Navbar />

      <div style={{maxWidth:750, margin:'0 auto', textAlign:'center'}}>
        <div style={{fontSize:70, marginBottom:10}}>ℹ️</div>
        <h1 style={{color:'#fff',fontWeight:800,fontSize:34,margin:'0 0 10px'}}>About WeatherLy</h1>
        <p style={{color:'rgba(255,255,255,0.65)',fontSize:16,marginBottom:50,maxWidth:500,margin:'0 auto 50px'}}>
          A beautiful, smart weather app built to keep you informed and stylish ✨
        </p>

        <div style={{display:'flex',gap:20,flexWrap:'wrap',justifyContent:'center',marginBottom:50}}>
          {team.map(t=>(
            <div key={t.name} style={{
              background:'rgba(255,255,255,0.08)', backdropFilter:'blur(15px)',
              borderRadius:22, padding:'30px 25px', minWidth:200, flex:1,
              border:'1px solid rgba(255,255,255,0.12)', textAlign:'center'
            }}>
              <div style={{fontSize:45, marginBottom:12}}>{t.emoji}</div>
              <div style={{color:'#fff',fontWeight:700,fontSize:16}}>{t.name}</div>
              <div style={{color:'#a78bfa',fontSize:13,margin:'4px 0 8px'}}>{t.role}</div>
              <div style={{color:'rgba(255,255,255,0.5)',fontSize:12}}>{t.desc}</div>
            </div>
          ))}
        </div>

        <div style={{
          background:'rgba(255,255,255,0.07)', borderRadius:22, padding:'30px 35px',
          border:'1px solid rgba(255,255,255,0.12)', marginBottom:25
        }}>
          <h3 style={{color:'#fff',fontWeight:700,fontSize:20,marginBottom:20}}>🛠️ Tech Stack</h3>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center'}}>
            {[
              {tech:'React',    color:'#61dafb', emoji:'⚛️'},
              {tech:'Node.js',  color:'#68a063', emoji:'🟢'},
              {tech:'MongoDB',  color:'#47a248', emoji:'🍃'},
              {tech:'Express',  color:'#fff',    emoji:'🚀'},
              {tech:'JWT Auth', color:'#f7df1e', emoji:'🔐'},
              {tech:'Vite',     color:'#bd34fe', emoji:'⚡'},
            ].map(s=>(
              <div key={s.tech} style={{
                padding:'10px 20px', borderRadius:30,
                background:'rgba(255,255,255,0.07)',
                border:`1px solid ${s.color}40`,
                color:s.color, fontWeight:600, fontSize:14
              }}>{s.emoji} {s.tech}</div>
            ))}
          </div>
        </div>

        <div style={{
          background:'linear-gradient(90deg,rgba(102,126,234,0.2),rgba(118,75,162,0.2))',
          borderRadius:22, padding:'25px',
          border:'1px solid rgba(167,139,250,0.3)',
          color:'rgba(255,255,255,0.7)', fontSize:14, lineHeight:1.8
        }}>
          🌍 WeatherLy gives you real-time weather, 7-day forecasts, and AI predictions.<br/>
          Built with ❤️ using modern web technologies.
        </div>
      </div>
    </div>
  );
}