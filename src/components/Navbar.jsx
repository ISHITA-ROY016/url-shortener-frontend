import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem('token') !== null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div 
        className="navbar-brand"
        onClick={() => navigate('/')}
        style={{ cursor: 'pointer' }}
      >
        🔗 URL Shortener
      </div>

      <div className="navbar-menu">
        {isAuthenticated ? (
          <>
            <Link
              to="/my-urls"
              className={`navbar-link ${
                location.pathname === '/my-urls' ? 'active' : ''
              }`}
            >
              My URLs
            </Link>

            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`navbar-link ${
                location.pathname === '/login' ? 'active' : ''
              }`}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className={`navbar-link ${
                location.pathname === '/signup' ? 'active' : ''
              }`}
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
