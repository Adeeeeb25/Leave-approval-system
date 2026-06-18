import { useState } from 'react';
import api from '../api';

export default function ApplyLeave() {
  const [form, setForm] = useState({ startDate: '', endDate: '', reason: '', file: null });
  const [msg, setMsg]   = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setForm({ ...form, file });
      setFileName(file.name);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(''); setError('');
    setLoading(true);
    
    if (new Date(form.startDate) > new Date(form.endDate)) {
      setError('End date must be after start date');
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('startDate', form.startDate);
      formData.append('endDate', form.endDate);
      formData.append('reason', form.reason);
      if (form.file) formData.append('file', form.file);

      await api.post('/leaves/apply', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('✅ Leave request submitted successfully!');
      setForm({ startDate: '', endDate: '', reason: '', file: null });
      setFileName('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.iconContainer}>📝</div>
        <h2 style={s.title}>Apply for Leave</h2>
        <p style={s.subtitle}>Submit your leave request</p>
        {error && <p style={s.error}>❌ {error}</p>}
        {msg   && <p style={s.success}>{msg}</p>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.row}>
            <div style={s.col}>
              <label style={s.label}>📅 Start Date</label>
              <input style={s.input} type="date" value={form.startDate}
                onChange={e => setForm({ ...form, startDate: e.target.value })} required />
            </div>
            <div style={s.col}>
              <label style={s.label}>📅 End Date</label>
              <input style={s.input} type="date" value={form.endDate}
                onChange={e => setForm({ ...form, endDate: e.target.value })} required />
            </div>
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>💬 Reason for Leave</label>
            <textarea style={s.textarea} rows={4} placeholder="Provide details about your leave request..." value={form.reason}
              onChange={e => setForm({ ...form, reason: e.target.value })} required />
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>📎 Attach Document (Optional)</label>
            <div style={s.fileInputWrapper}>
              <input type="file" id="file" onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" style={s.fileInput} />
              <label htmlFor="file" style={s.fileLabel}>
                {fileName ? `✅ ${fileName}` : '📤 Click to upload or drag & drop'}
              </label>
              <small style={s.helper}>PDF, Word, or Image files (Max 5MB)</small>
            </div>
          </div>
          <button style={{...s.btn, opacity: loading ? 0.7 : 1}} type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
}

const s = {
  wrapper: { minHeight: '90vh', padding: '30px 16px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '40px' },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.2)',
    padding: '40px',
    maxWidth: '600px',
    width: '100%'
  },
  iconContainer: { fontSize: '2.5rem', marginBottom: '12px' },
  title: { color: '#667eea', marginBottom: '8px', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#999', marginBottom: '28px', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', gap: '16px' },
  col: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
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
  textarea: {
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '0.95rem',
    resize: 'vertical',
    transition: 'all 0.3s ease',
    backgroundColor: '#f8f9fa',
    fontFamily: 'inherit'
  },
  fileInputWrapper: { display: 'flex', flexDirection: 'column', gap: '8px' },
  fileInput: { display: 'none' },
  fileLabel: {
    padding: '16px',
    border: '2px dashed #667eea',
    borderRadius: '12px',
    textAlign: 'center',
    backgroundColor: 'rgba(102, 126, 234, 0.05)',
    cursor: 'pointer',
    fontWeight: 500,
    color: '#667eea',
    transition: 'all 0.3s ease'
  },
  helper: { fontSize: '0.8rem', color: '#999', textAlign: 'center' },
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
    marginTop: '12px'
  },
  error: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#dc2626',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '0.9rem',
    border: '1px solid rgba(239, 68, 68, 0.3)'
  },
  success: {
    background: 'rgba(16, 185, 129, 0.1)',
    color: '#059669',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '0.9rem',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  }
};
