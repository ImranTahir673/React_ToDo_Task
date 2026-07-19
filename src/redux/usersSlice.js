import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/**
 * usersSlice — Redux Toolkit Slice #2
 * Demonstrates createAsyncThunk for async API calls.
 * Fetches user data from the JSONPlaceholder API.
 */

/**
 * fetchUsers — createAsyncThunk action
 * Performs an async GET request to the JSONPlaceholder API.
 * Redux Toolkit automatically generates pending/fulfilled/rejected action types.
 */
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch users');
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    /**
     * clearUsers — resets the users state back to initial
     */
    clearUsers: (state) => {
      state.users = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  /**
   * extraReducers — handles the async thunk lifecycle actions
   * This is the key pattern for createAsyncThunk:
   * - pending: set loading state
   * - fulfilled: store the data
   * - rejected: store the error
   */
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Something went wrong';
      });
  },
});

// Export actions
export const { clearUsers } = usersSlice.actions;

// Selectors
export const selectAllUsers = (state) => state.users.users;
export const selectUsersStatus = (state) => state.users.status;
export const selectUsersError = (state) => state.users.error;

export default usersSlice.reducer;
