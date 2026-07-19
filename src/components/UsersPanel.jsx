import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchUsers,
  clearUsers,
  selectAllUsers,
  selectUsersStatus,
  selectUsersError,
} from '../redux/usersSlice';

/**
 * UsersPanel — demonstrates createAsyncThunk lifecycle.
 * Dispatches fetchUsers() on mount and displays loading/error/success states.
 * Shows how extraReducers handle the async action lifecycle.
 */
function UsersPanel() {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  const handleRefresh = () => {
    dispatch(clearUsers());
    // After clearing, status goes back to 'idle',
    // and the useEffect will re-trigger fetchUsers
  };

  // Loading state
  if (status === 'loading') {
    return (
      <div className="users-panel">
        <div className="users-header">
          <h2>Users Directory</h2>
          <span className="users-badge">Loading...</span>
        </div>
        <div className="users-loading">
          <div className="spinner"></div>
          <p>Fetching users from API...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <div className="users-panel">
        <div className="users-header">
          <h2>Users Directory</h2>
        </div>
        <div className="users-error">
          <span className="error-icon">⚠️</span>
          <p>Failed to load users</p>
          <p className="error-detail">{error}</p>
          <button className="retry-btn" onClick={handleRefresh}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Success state
  return (
    <div className="users-panel">
      <div className="users-header">
        <div>
          <h2>Users Directory</h2>
          <p className="users-subtitle">
            Fetched via <code>createAsyncThunk</code> from JSONPlaceholder API
          </p>
        </div>
        <div className="users-header-actions">
          <span className="users-badge">{users.length} users</span>
          <button className="refresh-btn" onClick={handleRefresh} title="Refresh users">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10"></polyline>
              <polyline points="1 20 1 14 7 14"></polyline>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-card-avatar">
              {user.name.charAt(0)}
            </div>
            <div className="user-card-info">
              <h3 className="user-card-name">{user.name}</h3>
              <p className="user-card-email">{user.email}</p>
              <p className="user-card-company">
                {user.company?.name}
              </p>
            </div>
            <div className="user-card-meta">
              <span className="user-card-city">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {user.address?.city}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersPanel;
