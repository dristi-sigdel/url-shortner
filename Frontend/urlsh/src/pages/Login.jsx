import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { ROUTES } from '../constants/routes.js';

export default function Login() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || ROUTES.URLS;

  const onSubmit = async (values) => {
    setError('');
    try {
      await login({ username: values.username, password: values.password });
      navigate(from, { replace: true });
    } catch (e) {
      setError(e?.response?.data?.detail || e.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '80px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Sign in</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 12 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 6 }}>Username</label>
          <input type="text" {...register('username', { required: true })} style={input} placeholder="Enter username" />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 6 }}>Password</label>
          <input type="password" {...register('password', { required: true })} style={input} placeholder="Enter password" />
        </div>
        {error && <div style={{ color: '#b00' }}>{error}</div>}
        <button type="submit" disabled={isSubmitting} style={btnPrimary}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

const input = { width: '100%', padding: '10px 12px', borderRadius: 6, border: '1px solid #ccc' };
const btnPrimary = { padding: '10px 14px', borderRadius: 6, border: '1px solid #111', background: '#111', color: '#fff', cursor: 'pointer' };
