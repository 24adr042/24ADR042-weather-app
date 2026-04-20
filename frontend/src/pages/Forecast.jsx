import Navbar from '../components/Navbar';

const days = [
  {day:'Today',     emoji:'⛅', high:32, low:24, rain:'20%', desc:'Partly Cloudy', humidity:65},
  {day:'Tomorrow',  emoji:'🌧️', high:28, low:22, rain:'80%', desc:'Rainy',         humidity:85},
  {day:'Wednesday', emoji:'☀️', high:35, low:26, rain:'5%',  desc:'Sunny',         humidity:45},
  {day:'Thursday',  emoji:'🌤️', high:33, low:25, rain:'15%', desc:'Mostly Clear',  humidity:55},
  {day:'Friday',    emoji:'⛈️', high:27, low:21, rain:'90%', desc:'Thunderstorm',  humidity:90},
  {day:'Saturday',  emoji:'🌈', high:30, low:23, rain:'10%', desc:'Clearing Up',   humidity:50},
  {day:'Sunday',    emoji:'☀️', high:34, low:25, rain:'5%',  desc:'Sunny',         humidity:40},
];

export default function Forecast() {
  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',
      fontFamily:"'Poppins',sans-serif", padding:'90px 20px 40px'
    }}>
      <Navbar />
      <div style={{maxWidth:800,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:35}}>
          <div style={{fontSize:60}}>📅</div>
          <h1 style={{color:'#fff',fontWeight:800,fontSize:30,margin:'8px 0 5px'}}>7-Day Forecast</h1>
          <p style={{color:'rgba(255,255,255,0.55)',fontSize:14}}>Chennai weather outlook</p>
        </div>

        {days.map((d,i)=>(
          <div key={i} style={{
            background: i===0
              ? 'linear-gradient(90deg,rgba(102,126,234,0.3),rgba(118,75,162,0.3))'
              : 'rgba(255,255,255,0.05)',
            backdropFilter:'blur(15px)', borderRadius:20,
            padding:'18px 25px', marginBottom:12,
            border: i===0 ? '1px solid rgba(167,139,250,0.5)' : '1px solid rgba(255,255,255,0.08)',
            display:'flex', alignItems:'center',
            justifyContent:'space-between', flexWrap:'wrap', gap:10
          }}>
            <div style={{display:'flex',alignItems:'center',gap:14,minWidth:160}}>
              <span style={{fontSize:38}}>{d.emoji}</span>
              <div>
                <div style={{color:'#fff',fontWeight:700,fontSize:15,display:'flex',alignItems:'center',gap:6}}>
                  {d.day} {i===0&&<span style={{fontSize:11,background:'#a78bfa',borderRadius:8,padding:'2px 8px'}}>TODAY</span>}
                </div>
                <div style={{color:'rgba(255,255,255,0.5)',fontSize:12}}>{d.desc}</div>
              </div>
            </div>
            <div style={{color:'#60a5fa',fontSize:13,fontWeight:600}}>🌧️ {d.rain}</div>
            <div style={{color:'rgba(255,255,255,0.5)',fontSize:12}}>💧 {d.humidity}%</div>
            <div style={{textAlign:'right'}}>
              <span style={{color:'#fff',fontWeight:800,fontSize:20}}>{d.high}°</span>
              <span style={{color:'rgba(255,255,255,0.35)',fontSize:14}}> / {d.low}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}