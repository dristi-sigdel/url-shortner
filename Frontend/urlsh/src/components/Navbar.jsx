import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes.js';
import useAuth from '../hooks/useAuth.js';

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  const linkStyle = ({ isActive }) => ({
    padding: '8px 12px',
    borderRadius: 6,
    textDecoration: 'none',
    color: isActive ? '#fff' : '#111',
    background: isActive ? '#111' : 'transparent',
    border: '1px solid #111',
    marginRight: 8,
  });

  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
      <div style={{ fontWeight: 700, marginRight: 'auto' }}>URL Shortener</div>
      <NavLink to={ROUTES.URLS} style={linkStyle}>My URLs</NavLink>
      <NavLink to={ROUTES.ANALYTICS} style={linkStyle}>Analytics</NavLink>
      <button onClick={handleLogout} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #e11', background: '#fff', color: '#e11' }}>
        Logout
      </button>
    </nav>
  );
}
