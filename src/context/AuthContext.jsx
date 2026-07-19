import React, { createContext, useReducer, useContext } from 'react';

/**
 * AuthContext — Context API demonstration using useReducer
 * Provides a shared authentication state across the application.
 * Demonstrates the createContext + useReducer pattern for more complex state.
 */
const AuthContext = createContext();

// Action types for the auth reducer
const AUTH_ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
};

// Initial auth state
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
};

/**
 * authReducer — manages auth state transitions.
 * Demonstrates how useReducer handles complex state logic
 * compared to simple useState.
 */
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
      };
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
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
 * AuthProvider wraps the app and provides authentication state + actions
 * to all children via Context API.
 * Uses useReducer for state management to demonstrate
 * the Context + Reducer pattern.
 */
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Simulated login — fake async operation to demonstrate loading state
  const login = async (username) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

    // Simulate a brief network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    dispatch({
      type: AUTH_ACTIONS.LOGIN,
      payload: {
        name: username,
        avatar: username.charAt(0).toUpperCase(),
        loginTime: new Date().toLocaleTimeString(),
      },
    });
  };

  // Logout action
  const logout = () => {
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
