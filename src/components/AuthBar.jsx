import React from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * AuthBar — displays user info and logout button in the navbar.
 * Uses real JWT authentication from AuthContext.
 * Accepts onLogout prop from Navbar for additional cleanup (clearing Redux state).
 */
function AuthBar({ onLogout }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="auth-bar auth-bar--logged-in">
      <div className="auth-user-info">
        <span className="auth-avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </span>
        <span className="auth-greeting">Hey, {user.name}!</span>
      </div>
      <button className="auth-logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default AuthBar;
