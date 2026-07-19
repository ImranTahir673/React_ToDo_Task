import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * AuthBar — demonstrates consuming AuthContext.
 * Shows a login form when not authenticated,
 * and a user greeting with logout button when authenticated.
 */
function AuthBar() {
  const { user, isAuthenticated, loading, login, logout } = useAuth();
  const [username, setUsername] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed) {
      await login(trimmed);
      setUsername('');
    }
  };

  if (loading) {
    return (
      <div className="auth-bar">
        <div className="auth-loading">
          <div className="auth-spinner"></div>
          <span>Signing in...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="auth-bar auth-bar--logged-in">
        <div className="auth-user-info">
          <span className="auth-avatar">{user.avatar}</span>
          <span className="auth-greeting">Hey, {user.name}!</span>
        </div>
        <button className="auth-logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="auth-bar">
      <form className="auth-form" onSubmit={handleLogin}>
        <input
          type="text"
          className="auth-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your name..."
          aria-label="Username input"
        />
        <button type="submit" className="auth-login-btn">
          Sign In
        </button>
      </form>
    </div>
  );
}

export default AuthBar;
