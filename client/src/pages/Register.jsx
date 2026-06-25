import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!email || !password) {
      setMessage('Please provide email and password');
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

    try {
      setLoading(true);
      await register(email, password);
      navigate('/');
    } catch (error) {
      setMessage(error.message || 'Error registering user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <div className="w-full max-w-sm bg-[#1a1a1a] border border-gray-700 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-white mb-6">Create Account</h2>
        <form onSubmit={handleSubmit} aria-describedby="form-message">
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 bg-[#0d0d0d] border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 bg-[#0d0d0d] border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
            />
            <small className="text-gray-400 text-xs mt-1 block">At least 6 characters</small>
          </div>
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-3 py-2 bg-[#0d0d0d] border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        {message && <p id="form-message" role="alert" className="text-red-400 text-sm mt-4">{message}</p>}
        <p className="text-sm text-gray-400 mt-6 text-center">
          Already have an account? <Link to="/login" className="text-blue-400 hover:text-blue-300 transition">Login here</Link>.
        </p>
      </div>
    </div>
  );
}

export default Register;
