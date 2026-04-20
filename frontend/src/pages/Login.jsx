import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if(!form.email || !form.password){ setMsg('⚠️ Fill all fields!'); return; }
    setLoading(true); setMsg('');
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if(res.ok){
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.name);
        navigate('/dashboard');
      } else { setMsg(data.message); }
    } catch { setMsg('❌ Backend not running! Start server.js first.'); }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg,#4facfe 0%,#00f2fe 40%,#667eea 100%)',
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
        <div style={{fontSize:60}}>🔑</div>
        <h2 style={{color:'#fff',fontWeight:800,fontSize:28,margin:'8px 0 4px'}}>Welcome Back!</h2>
        <p style={{color:'rgba(255,255,255,0.75)',marginBottom:28,fontSize:14}}>Login to check the weather 🌤️</p>

        {['email','password'].map(field=>(
          <input key={field}
            type={field==='password'?'password':'email'}
            placeholder={field==='email'?'📧 Email Address':'🔒 Password'}
            value={form[field]}
            onChange={e=>setForm({...form,[field]:e.target.value})}
            onKeyDown={e=>e.key==='Enter'&&handleLogin()}
            style={{
              width:'100%', padding:'14px 18px', borderRadius:15,
              border:'1.5px solid rgba(255,255,255,0.4)',
              background:'rgba(255,255,255,0.2)', color:'#fff',
              fontSize:15, outline:'none', marginBottom:15, boxSizing:'border-box'
            }}
          />
        ))}

        {msg && <p style={{
          color: msg.includes('✅')?'#90ff90':'#ffcccc',
          fontSize:14, marginBottom:12, fontWeight:500
        }}>{msg}</p>}

        <button onClick={handleLogin} disabled={loading} style={{
          width:'100%', padding:15, borderRadius:50, border:'none',
          background:'linear-gradient(90deg,#fff,#e0f7ff)',
          color:'#0066cc', fontWeight:800, fontSize:16, cursor:'pointer',
          boxShadow:'0 8px 20px rgba(0,0,0,0.15)', marginBottom:15
        }}>{loading ? '⏳ Logging in...' : '✨ Login Now'}</button>

        <p style={{color:'rgba(255,255,255,0.8)',fontSize:14}}>
          No account?{' '}
          <span style={{color:'#fff',cursor:'pointer',fontWeight:700,textDecoration:'underline'}}
            onClick={()=>navigate('/signup')}>Sign Up →</span>
        </p>
      </div>
    </div>
  );
}