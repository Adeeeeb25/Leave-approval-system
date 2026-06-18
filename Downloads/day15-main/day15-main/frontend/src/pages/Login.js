import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { username: form.username, password: form.password });
      if (form.remember) localStorage.setItem('rememberMe', form.username);
      login(data);
      navigate(data.role === 'MANAGER' ? '/pending' : '/apply');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.iconContainer}>🔐</div>
        <h2 style={s.title}>Welcome Back</h2>
        <p style={s.subtitle}>Sign in to your account</p>
        {error && <p style={s.error}>❌ {error}</p>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.inputGroup}>
            <label style={s.label}>👤 Username</label>
            <input style={s.input} placeholder="Enter your username" value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })} required />
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>🔑 Password</label>
            <input style={s.input} type="password" placeholder="Enter your password" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div style={s.checkboxGroup}>
            <input type="checkbox" id="remember" checked={form.remember}
              onChange={e => setForm({ ...form, remember: e.target.checked })} />
            <label htmlFor="remember" style={s.checkboxLabel}>Remember me</label>
          </div>
          <button style={{...s.btn, opacity: loading ? 0.7 : 1}} type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={s.footer}>Don't have an account? <Link to="/register" style={s.link}>Register here</Link></p>
      </div>
    </div>
  );
}

const s = {
  wrapper: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', padding: '20px' },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '48px 36px',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.2)',
    width: '100%',
    maxWidth: '400px'
  },
  iconContainer: { fontSize: '3rem', marginBottom: '16px' },
  title: { marginBottom: '8px', color: '#667eea', textAlign: 'center', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#999', textAlign: 'center', marginBottom: '28px', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '0.9rem', fontWeight: 600, color: '#333' },
  input: {
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    backgroundColor: '#f8f9fa'
  },
  checkboxGroup: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' },
  checkboxLabel: { fontSize: '0.9rem', color: '#666', cursor: 'pointer' },
  btn: {
    padding: '12px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 600,
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
    marginTop: '8px'
  },
  error: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#dc2626',
    padding: '12px 16px',
    borderRadius: '12px',
    marginBottom: '16px',
    fontSize: '0.9rem',
    border: '1px solid rgba(239, 68, 68, 0.3)'
  },
  footer: { textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#666' },
  link: { color: '#667eea', textDecoration: 'none', fontWeight: 600 }
};
