import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', username: '', password: '', confirmPassword: '', role: 'EMPLOYEE' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (pwd) => pwd.length >= 6;
  const passwordsMatch = form.password === form.confirmPassword && form.password !== '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    
    if (!validatePassword(form.password)) {
      setError('Password must be at least 6 characters long');
      return;
    }
    if (!passwordsMatch) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/register', { name: form.name, username: form.username, password: form.password, role: form.role });
      setMsg('✅ Registered successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.iconContainer}>👤</div>
        <h2 style={s.title}>Create Account</h2>
        <p style={s.subtitle}>Join our leave management system</p>
        {error && <p style={s.error}>❌ {error}</p>}
        {msg   && <p style={s.success}>{msg}</p>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.inputGroup}>
            <label style={s.label}>Full Name</label>
            <input style={s.input} placeholder="Enter your full name" value={form.name}
              onChange={set('name')} required />
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>Username</label>
            <input style={s.input} placeholder="Choose a username" value={form.username}
              onChange={set('username')} required />
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>Password</label>
            <input style={s.input} type="password" placeholder="Min. 6 characters" value={form.password}
              onChange={set('password')} required />
            <small style={s.helper}>Password must be at least 6 characters</small>
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>Confirm Password</label>
            <input style={{...s.input, borderColor: passwordsMatch ? '#10b981' : '#e0e0e0'}}
              type="password" placeholder="Confirm your password" value={form.confirmPassword}
              onChange={set('confirmPassword')} required />
            {passwordsMatch && <small style={{...s.helper, color: '#10b981'}}>✅ Passwords match</small>}
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>Role</label>
            <select style={s.input} value={form.role} onChange={set('role')}>
              <option value="EMPLOYEE">👨‍💼 Employee</option>
              <option value="MANAGER">👔 Manager</option>
            </select>
          </div>
          <button style={{...s.btn, opacity: loading ? 0.7 : 1}} type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p style={s.footer}>Already have an account? <Link to="/login" style={s.link}>Login here</Link></p>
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
    maxWidth: '420px'
  },
  iconContainer: { fontSize: '3rem', marginBottom: '16px' },
  title: { marginBottom: '8px', color: '#667eea', textAlign: 'center', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#999', textAlign: 'center', marginBottom: '28px', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.9rem', fontWeight: 600, color: '#333' },
  input: {
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    backgroundColor: '#f8f9fa'
  },
  helper: { fontSize: '0.8rem', color: '#999' },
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
  success: {
    background: 'rgba(16, 185, 129, 0.1)',
    color: '#059669',
    padding: '12px 16px',
    borderRadius: '12px',
    marginBottom: '16px',
    fontSize: '0.9rem',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  footer: { textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#666' },
  link: { color: '#667eea', textDecoration: 'none', fontWeight: 600 }
};
