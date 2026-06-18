import { useEffect, useState } from 'react';
import api from '../api';

export default function PendingRequests() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [comment, setComment] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const load = () => {
    setLoading(true);
    api.get('/leaves/pending').then(r => setLeaves(r.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAction = async (status) => {
    setActionLoading(true);
    try {
      await api.put(`/leaves/${modal.id}/action`, { status, managerComment: comment });
      setModal(null);
      setComment('');
      load();
    } catch (err) {
      alert('Error updating leave: ' + (err.response?.data?.message || 'Unknown error'));
    } finally {
      setActionLoading(false);
    }
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.headerContainer}>
          <h2 style={s.title}>✅ Pending Leave Requests</h2>
          <p style={s.subtitle}>Review and approve/reject employee requests</p>
        </div>
        {loading ? (
          <div style={s.loadingContainer}>
            <div style={s.spinner}></div>
            <p>Loading requests...</p>
          </div>
        ) : leaves.length === 0 ? (
          <div style={s.emptyContainer}>
            <span style={s.emptyIcon}>✅</span>
            <p style={s.emptyText}>No pending requests</p>
          </div>
        ) : (
          <div style={s.tableWrapper}>
            <table style={s.table}>
              <thead>
                <tr>
                  {['Employee', 'Start Date', 'End Date', 'Reason', 'Action'].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leaves.map(l => (
                  <tr key={l._id} style={s.tr}>
                    <td style={s.td}>
                      <div style={s.employeeName}>👤 {l.employee?.name}</div>
                    </td>
                    <td style={s.td}>{fmt(l.startDate)}</td>
                    <td style={s.td}>{fmt(l.endDate)}</td>
                    <td style={s.td}>{l.reason || '-'}</td>
                    <td style={s.td}>
                      <button style={s.reviewBtn} onClick={() => setModal({ id: l._id, name: l.employee?.name })}
                        title="Click to review">Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div style={s.overlay} onClick={() => !actionLoading && setModal(null)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>📋 Review Request</h3>
              <p style={s.modalSubtitle}>Leave for {modal.name}</p>
            </div>
            <div style={s.inputGroup}>
              <label style={s.label}>💬 Comment (Optional)</label>
              <textarea style={s.input} placeholder="Add your feedback..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                rows={3}
                disabled={actionLoading} />
            </div>
            <div style={s.modalActions}>
              <button style={{ ...s.btn, background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)', opacity: actionLoading ? 0.7 : 1 }}
                onClick={() => handleAction('APPROVED')} disabled={actionLoading}>
                ✅ Approve
              </button>
              <button style={{ ...s.btn, background: 'linear-gradient(135deg, #f44336 0%, #da190b 100%)', opacity: actionLoading ? 0.7 : 1 }}
                onClick={() => handleAction('REJECTED')} disabled={actionLoading}>
                ❌ Reject
              </button>
              <button style={{ ...s.btn, background: '#999' }}
                onClick={() => { setModal(null); setComment(''); }} disabled={actionLoading}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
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
    maxWidth: '900px',
    width: '100%'
  },
  headerContainer: { marginBottom: '30px' },
  title: { color: '#667eea', marginBottom: '8px', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#999', fontSize: '0.95rem' },
  loadingContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '40px', color: '#999' },
  spinner: { width: '40px', height: '40px', border: '3px solid rgba(102, 126, 234, 0.2)', borderTop: '3px solid #667eea', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' },
  th: { background: 'rgba(102, 126, 234, 0.08)', padding: '14px 12px', textAlign: 'left', fontWeight: 700, color: '#667eea', borderBottom: '2px solid rgba(102, 126, 234, 0.2)' },
  tr: { transition: 'all 0.3s ease' },
  td: { padding: '14px 12px', borderBottom: '1px solid rgba(0, 0, 0, 0.05)', color: '#333' },
  employeeName: { fontWeight: 600, color: '#333' },
  reviewBtn: { padding: '8px 16px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)', transition: 'all 0.3s ease' },
  emptyContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '60px 20px', color: '#999' },
  emptyIcon: { fontSize: '3rem' },
  emptyText: { fontSize: '1.1rem', fontWeight: 500 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(5px)' },
  modal: {
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '36px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255, 255, 255, 0.3)'
  },
  modalHeader: { marginBottom: '24px' },
  modalTitle: { color: '#667eea', marginBottom: '4px', fontSize: '1.4rem', fontWeight: 700 },
  modalSubtitle: { color: '#999', fontSize: '0.9rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' },
  label: { fontSize: '0.9rem', fontWeight: 600, color: '#333' },
  input: {
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '0.95rem',
    backgroundColor: '#f8f9fa',
    fontFamily: 'inherit',
    transition: 'all 0.3s ease',
    resize: 'vertical'
  },
  modalActions: { display: 'flex', gap: '12px' },
  btn: { flex: 1, padding: '12px', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', transition: 'all 0.3s ease' }
};
