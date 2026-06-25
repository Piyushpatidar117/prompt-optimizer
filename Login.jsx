import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    try {
      if (!username || !password) {
        setMessage('Please enter username and password');
        return;
      }
      setLoading(true);
      const response = await axios.post('/api/auth/login', { username, password });
      // Assuming the backend sends back user data on success
      login(response.data.user);
      navigate('/dashboard'); // Redirect to a protected dashboard page
    } catch (error) {
      setMessage(error.response?.data?.message || error.response?.data || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '2rem auto', padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: 8, fontFamily: 'sans-serif' }}>
      <h2 style={{ marginBottom: 8 }}>Login</h2>
      <form onSubmit={handleSubmit} aria-describedby="form-message">
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="username" style={{ display: 'block', marginBottom: 6 }}>Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 4, border: '1px solid #cbd5e1' }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: 6 }}>Password</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ flex: 1, padding: '8px 10px', borderRadius: 4, border: '1px solid #cbd5e1' }}
            />
            <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label="Toggle password visibility" style={{ padding: '8px 10px' }}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px 12px', borderRadius: 6, background: '#111827', color: '#fff', border: 'none' }}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
      {message && <p id="form-message" role="alert" style={{ color: 'crimson', marginTop: 12 }}>{message}</p>}
      <p style={{ marginTop: 12 }}>
        Don't have an account? <Link to="/register">Register here</Link>.
      </p>
    </div>
  );
}

export default Login;