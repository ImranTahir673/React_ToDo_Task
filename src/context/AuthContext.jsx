import React, { createContext, useReducer, useContext, useEffect } from 'react';
import API from '../api/axiosConfig';

/**
 * AuthContext — Context API with real JWT authentication.
 * Provides login, register, logout, and auto-load user on mount.
 * Uses the Express backend API for authentication.
 */
const AuthContext = createContext();

// Action types for the auth reducer
const AUTH_ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  AUTH_ERROR: 'AUTH_ERROR',
};

// Initial auth state — check localStorage for existing token
const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('token'),
  loading: true, // Start as true to check token on mount
  error: null,
};

/**
 * authReducer — manages auth state transitions.
 */
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case AUTH_ACTIONS.AUTH_ERROR:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
}

/**
 * Custom hook to consume the AuthContext.
 * Throws an error if used outside of AuthProvider.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/**
 * AuthProvider wraps the app and provides real JWT authentication.
 * On mount, checks for existing token and loads user data.
 */
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // On mount, verify existing token by fetching user data
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
        return;
      }

      try {
        const res = await API.get('/api/auth/me');
        dispatch({
          type: AUTH_ACTIONS.LOGIN,
          payload: res.data.data,
        });
      } catch (err) {
        // Token is invalid or expired
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        dispatch({ type: AUTH_ACTIONS.AUTH_ERROR, payload: 'Session expired' });
      }
    };

    loadUser();
  }, []);

  // Register a new user
  const register = async (name, email, password) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

    const res = await API.post('/api/auth/register', {
      name,
      email,
      password,
    });

    // Store token and user data
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.data));

    dispatch({
      type: AUTH_ACTIONS.LOGIN,
      payload: res.data.data,
    });
  };

  // Login with email and password
  const login = async (email, password) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

    const res = await API.post('/api/auth/login', {
      email,
      password,
    });

    // Store token and user data
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.data));

    dispatch({
      type: AUTH_ACTIONS.LOGIN,
      payload: res.data.data,
    });
  };

  // Logout — clear token and user data
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    error: state.error,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
