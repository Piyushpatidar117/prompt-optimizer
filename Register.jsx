import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    try {
      if (!username || !password) {
        setMessage('Please provide username and password');
        return;
      }
      if (password.length < 6) {
        setMessage('Password must be at least 6 characters');
        return;
      }
      if (password !== confirmPassword) {
        setMessage('Passwords do not match');
        return;
      }
      setLoading(true);
      const response = await axios.post('/api/auth/register', { username, password });
      setMessage(response.data?.message || 'Registration successful');
      // Redirect to login after short delay
      setTimeout(() => navigate('/login'), 900);
    } catch (error) {
      setMessage(error.response?.data?.message || error.response?.data || 'Error registering user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: 8, fontFamily: 'sans-serif' }}>
      <h2 style={{ marginBottom: 8 }}>Create an account</h2>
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
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 4, border: '1px solid #cbd5e1' }}
          />
          <small style={{ color: '#6b7280' }}>Use at least 6 characters.</small>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: 6 }}>Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px 10px', borderRadius: 4, border: '1px solid #cbd5e1' }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px 12px', borderRadius: 6, background: '#0f172a', color: '#fff', border: 'none' }}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      {message && <p id="form-message" role="alert" style={{ color: message.toLowerCase().includes('success') ? 'green' : 'crimson', marginTop: 12 }}>{message}</p>}
      <p style={{ marginTop: 12 }}>
        Already have an account? <Link to="/login">Login here</Link>.
      </p>
    </div>
  );
}

export default Register;