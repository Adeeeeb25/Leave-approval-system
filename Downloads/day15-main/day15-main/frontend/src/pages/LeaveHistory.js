import { useEffect, useState } from 'react';
import api from '../api';

const badgeStyle = { PENDING: { bg: 'rgba(255, 193, 7, 0.1)', color: '#f57f17' }, APPROVED: { bg: 'rgba(76, 175, 80, 0.1)', color: '#2e7d32' }, REJECTED: { bg: 'rgba(244, 67, 54, 0.1)', color: '#c62828' } };

export default function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/leaves/my-history')
      .then(r => setLeaves(r.data))
      .finally(() => setLoading(false));
  }, []);

  const fmt = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div style={s.wrapper}>
      <div style={s.card}>
        <div style={s.headerContainer}>
          <h2 style={s.title}>📊 My Leave History</h2>
          <p style={s.subtitle}>Track all your leave requests</p>
        </div>
        {loading ? (
          <div style={s.loadingContainer}>
            <div style={s.spinner}></div>
            <p>Loading your records...</p>
          </div>
        ) : leaves.length === 0 ? (
          <div style={s.emptyContainer}>
            <span style={s.emptyIcon}>📄</span>
            <p style={s.emptyText}>No leave requests yet</p>
          </div>
        ) : (
          <div style={s.tableWrapper}>
            <table style={s.table}>
              <thead>
                <tr>
                  {['Start Date', 'End Date', 'Reason', 'Status', 'Comment'].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leaves.map(l => (
                  <tr key={l._id} style={s.tr}>
                    <td style={s.td}>{fmt(l.startDate)}</td>
                    <td style={s.td}>{fmt(l.endDate)}</td>
                    <td style={s.td}>{l.reason || '-'}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, background: badgeStyle[l.status].bg, color: badgeStyle[l.status].color }}>
                        {l.status}
                      </span>
                    </td>
                    <td style={s.td}>{l.managerComment || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
  badge: { padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, display: 'inline-block' },
  emptyContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '60px 20px', color: '#999' },
  emptyIcon: { fontSize: '3rem' },
  emptyText: { fontSize: '1.1rem', fontWeight: 500 }
};
