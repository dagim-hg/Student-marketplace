import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    universityName: '',
    phone: '',
    telegramUsername: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }
    if (formData.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }
    if (!formData.email.includes('@')) {
      return setError('Please enter a valid university email');
    }

    setIsSubmitting(true);
    try {
      await signup(formData);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to create account');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container flex justify-center items-center" style={{ minHeight: '70vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
        <h2 className="text-center" style={{ marginBottom: '0.5rem' }}>Join the Marketplace</h2>
        <p className="text-center" style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          Create an account with your university email
        </p>

        {error && (
          <div style={{ backgroundColor: 'rgba(255, 50, 50, 0.1)', borderLeft: '4px solid var(--danger)', padding: '0.8rem', marginBottom: '1.5rem', borderRadius: '4px', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label" htmlFor="name">Full Name</label>
            <input 
              id="name"
              type="text" 
              className="input-field" 
              placeholder="Jane Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="email">University Email</label>
            <input 
              id="email"
              type="email" 
              className="input-field" 
              placeholder="student@university.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group">
            <label className="input-label" htmlFor="universityName">University Name</label>
            <input 
              id="universityName"
              type="text" 
              className="input-field" 
              placeholder="e.g. ASTU"
              value={formData.universityName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label" htmlFor="phone">Phone Number</label>
              <input 
                id="phone"
                type="tel" 
                className="input-field" 
                placeholder="+251..."
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="telegramUsername">Telegram Username</label>
              <input 
                id="telegramUsername"
                type="text" 
                className="input-field" 
                placeholder="@username"
                value={formData.telegramUsername}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="flex" style={{ flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div className="input-group">
              <label className="input-label" htmlFor="password">Password</label>
              <input 
                id="password"
                type="password" 
                className="input-field" 
                placeholder="••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="confirmPassword">Confirm</label>
              <input 
                id="confirmPassword"
                type="password" 
                className="input-field" 
                placeholder="••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="text-center mt-6" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ fontWeight: '500' }}>Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
