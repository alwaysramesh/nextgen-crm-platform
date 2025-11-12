import React, { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { SocketContext } from '../context/SocketContext';

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const { notifications } = useContext(SocketContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-brand">Next-Gen CRM</div>
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/leads">Leads</Link>
        </div>
        <div className="nav-right">
          <div className="notifications">
            🔔 {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
          </div>
          <span className="user-info">{user?.name} ({user?.role})</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
