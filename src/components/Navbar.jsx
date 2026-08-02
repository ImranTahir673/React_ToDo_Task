import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import ThemeToggle from './ThemeToggle';
import AuthBar from './AuthBar';
import { useAuth } from '../context/AuthContext';
import { clearTodos } from '../redux/todosSlice';

/**
 * Navbar — top navigation bar with:
 * - App branding
 * - Route navigation links (Todos, Users)
 * - Auth bar (Context API — real JWT)
 * - Theme toggle (Context API)
 */
function Navbar() {
  const { logout } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(clearTodos());
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1 className="navbar-logo">Task Flow</h1>
        <span className="navbar-tagline">MERN Stack Todo App</span>
      </div>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-link ${isActive ? 'nav-link--active' : ''}`
          }
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          Todos
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `nav-link ${isActive ? 'nav-link--active' : ''}`
          }
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          Users
        </NavLink>
      </div>

      <div className="navbar-actions">
        <AuthBar onLogout={handleLogout} />
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;
