import Navbar from '../components/Navbar';

export default function Login() {
  return (
    <div style={{
      height:'100vh',
      background:'linear-gradient(to top,#ff9a9e,#fecfef)'
    }}>
      
      <Navbar />

      <div style={center}>
        <div style={box}>
          <h2>🔑 Login</h2>
          <input placeholder="Email" style={inp}/>
          <input type="password" placeholder="Password" style={inp}/>
          <button style={btn}>Login</button>
        </div>
      </div>

    </div>
  );
}

const center = {
  display:'flex',
  justifyContent:'center',
  alignItems:'center',
  height:'80vh'
};

const box = {
  background:'#fff',
  padding:30,
  borderRadius:20,
  textAlign:'center'
};

const inp = {
  display:'block',
  margin:'10px auto',
  padding:10
};

const btn = {
  padding:'10px 20px'
};