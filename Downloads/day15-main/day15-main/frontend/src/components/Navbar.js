import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={styles.nav}>
      <div style={styles.brandContainer}>
        <span style={styles.icon}>📋</span>
        <span style={styles.brand}>Leave Approval System</span>
      </div>
      {auth && (
        <div style={styles.links}>
          <div style={styles.navLinks}>
            {auth.role === 'EMPLOYEE' && <>
              <Link to="/apply" style={styles.link}>📝 Apply Leave</Link>
              <Link to="/history" style={styles.link}>📊 My History</Link>
            </>}
            {auth.role === 'MANAGER' && (
              <Link to="/pending" style={styles.link}>✅ Pending Requests</Link>
            )}
          </div>
          <div style={styles.userSection}>
            <span style={styles.user}>👤 {auth.name}</span>
            <span style={styles.role}>{auth.role}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </div>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    background: 'rgba(102, 126, 234, 0.95)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    padding: '16px 28px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  icon: {
    fontSize: '1.8rem'
  },
  brand: {
    color: '#fff',
    fontWeight: 700,
    fontSize: '1.3rem',
    letterSpacing: '0.5px'
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px'
  },
  link: {
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '0.95rem',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'all 0.3s ease'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    paddingLeft: '24px',
    borderLeft: '1px solid rgba(255, 255, 255, 0.2)'
  },
  user: {
    color: 'rgba(255, 255, 255, 0.95)',
    fontSize: '0.95rem',
    fontWeight: 600
  },
  role: {
    background: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: 600
  },
  btn: {
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: '#fff',
    border: 'none',
    padding: '8px 18px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem',
    boxShadow: '0 4px 15px rgba(245, 87, 108, 0.3)'
  }
};
