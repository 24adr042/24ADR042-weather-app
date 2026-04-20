import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Signup() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if(!form.name || !form.email || !form.password){ setMsg('⚠️ Fill all fields!'); return; }
    if(form.password.length < 6){ setMsg('⚠️ Password must be 6+ characters!'); return; }
    setLoading(true); setMsg('');
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setMsg(data.message);
      if(res.ok) setTimeout(()=>navigate('/login'), 1500);
    } catch { setMsg('❌ Backend not running! Start server.js first.'); }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg,#f093fb 0%,#f5576c 40%,#fda085 100%)',
      display:'flex', alignItems:'center', justifyContent:'center',
      fontFamily:"'Poppins',sans-serif", padding:'80px 20px 20px'
    }}>
      <style>{`
        input::placeholder{color:rgba(255,255,255,0.6);}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
      <Navbar />
      <div style={{
        background:'rgba(255,255,255,0.15)', backdropFilter:'blur(25px)',
        borderRadius:30, padding:'50px 40px', width:'100%', maxWidth:420,
        border:'1px solid rgba(255,255,255,0.3)',
        boxShadow:'0 30px 60px rgba(0,0,0,0.2)', textAlign:'center',
        animation:'fadeUp 0.6s ease forwards'
      }}>
        <div style={{fontSize:60}}>🌸</div>
        <h2 style={{color:'#fff',fontWeight:800,fontSize:28,margin:'8px 0 4px'}}>Create Account</h2>
        <p style={{color:'rgba(255,255,255,0.75)',marginBottom:28,fontSize:14}}>Join WeatherLy today! ✨</p>

        {[
          {field:'name',   type:'text',     ph:'👤 Your Full Name'},
          {field:'email',  type:'email',    ph:'📧 Email Address'},
          {field:'password',type:'password',ph:'🔒 Password (6+ chars)'},
        ].map(({field,type,ph})=>(
          <input key={field} type={type} placeholder={ph}
            value={form[field]}
            onChange={e=>setForm({...form,[field]:e.target.value})}
            onKeyDown={e=>e.key==='Enter'&&handleSignup()}
            style={{
              width:'100%', padding:'14px 18px', borderRadius:15,
              border:'1.5px solid rgba(255,255,255,0.4)',
              background:'rgba(255,255,255,0.2)', color:'#fff',
              fontSize:15, outline:'none', marginBottom:15, boxSizing:'border-box'
            }}
          />
        ))}

        {msg && <p style={{
          color:msg.includes('✅')?'#90ff90':'#ffcccc',
          fontSize:14, marginBottom:12, fontWeight:500
        }}>{msg}</p>}

        <button onClick={handleSignup} disabled={loading} style={{
          width:'100%', padding:15, borderRadius:50, border:'none',
          background:'linear-gradient(90deg,#fff,#ffe0f0)',
          color:'#c2185b', fontWeight:800, fontSize:16, cursor:'pointer',
          boxShadow:'0 8px 20px rgba(0,0,0,0.15)', marginBottom:15
        }}>{loading ? '⏳ Creating...' : '🚀 Sign Up Now'}</button>

        <p style={{color:'rgba(255,255,255,0.8)',fontSize:14}}>
          Already have account?{' '}
          <span style={{color:'#fff',cursor:'pointer',fontWeight:700,textDecoration:'underline'}}
            onClick={()=>navigate('/login')}>Login →</span>
        </p>
      </div>
    </div>
  );
}