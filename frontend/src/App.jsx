import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Forecast from './pages/Forecast';
import Predict from './pages/Predict';
import About from './pages/About';

function App() {
  const token = localStorage.getItem('token');
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
      <Route path="/forecast" element={token ? <Forecast /> : <Navigate to="/login" />} />
      <Route path="/predict" element={token ? <Predict /> : <Navigate to="/login" />} />
    </Routes>
  );
}

export default App;