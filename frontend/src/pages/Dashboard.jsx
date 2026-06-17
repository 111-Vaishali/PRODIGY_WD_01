import { useAuth } from '../services/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <h2>Unauthorized</h2>
        <p className="subtitle">Please log in to view this page.</p>
        <button onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="glass-card">
      <div className="dashboard-container">
        <span className="user-badge">Explorer</span>
        <h1>Hello, {user.name}!</h1>
        <p className="subtitle" style={{ marginBottom: '12px' }}>{user.email}</p>
        
        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
        
        <div style={{ textAlign: 'left', width: '100%' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>Security Status</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
            Your account is protected with JWT authentication and secure cookies.
          </p>
        </div>

        <button className="logout-btn" style={{ marginTop: '30px' }} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}