import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api/axiosConfig';

/**
 * todosSlice — Redux Toolkit Slice with async thunks.
 * All CRUD operations now go through the Express backend API.
 * Replaces localStorage with MongoDB persistence.
 */

// Async Thunks — API calls for CRUD operations

/**
 * fetchTodos — GET /api/tasks
 * Fetches all tasks for the logged-in user from the backend.
 */
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get('/api/tasks?limit=100');
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to fetch tasks'
      );
    }
  }
);

/**
 * addTodoAsync — POST /api/tasks
 * Creates a new task on the backend.
 */
export const addTodoAsync = createAsyncThunk(
  'todos/addTodo',
  async (title, { rejectWithValue }) => {
    try {
      const res = await API.post('/api/tasks', {
        title,
        status: 'pending',
      });
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to add task'
      );
    }
  }
);

/**
 * toggleTodoAsync — PUT /api/tasks/:id
 * Toggles the task status between 'pending' and 'completed'.
 */
export const toggleTodoAsync = createAsyncThunk(
  'todos/toggleTodo',
  async ({ id, currentStatus }, { rejectWithValue }) => {
    try {
      const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      const res = await API.put(`/api/tasks/${id}`, { status: newStatus });
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to update task'
      );
    }
  }
);

/**
 * deleteTodoAsync — DELETE /api/tasks/:id
 * Deletes a task from the backend.
 */
export const deleteTodoAsync = createAsyncThunk(
  'todos/deleteTodo',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/api/tasks/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to delete task'
      );
    }
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all', // 'all' | 'active' | 'completed'
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    actionLoading: {}, // Track loading state per item { [id]: true }
  },
  reducers: {
    /**
     * setFilter — sets the active filter for displaying todos
     * @param {string} action.payload — 'all' | 'active' | 'completed'
     */
    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    /**
     * clearError — clears the error state
     */
    clearError: (state) => {
      state.error = null;
    },

    /**
     * clearTodos — resets todos state (used on logout)
     */
    clearTodos: (state) => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
      state.actionLoading = {};
    },
  },
  extraReducers: (builder) => {
    builder
      // --- Fetch Todos ---
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // --- Add Todo ---
      .addCase(addTodoAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(addTodoAsync.rejected, (state, action) => {
        state.error = action.payload;
      })

      // --- Toggle Todo ---
      .addCase(toggleTodoAsync.pending, (state, action) => {
        const id = action.meta.arg.id;
        state.actionLoading[id] = true;
      })
      .addCase(toggleTodoAsync.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.items.findIndex((item) => item._id === updated._id);
        if (index !== -1) {
          state.items[index] = updated;
        }
        delete state.actionLoading[updated._id];
      })
      .addCase(toggleTodoAsync.rejected, (state, action) => {
        const id = action.meta.arg.id;
        delete state.actionLoading[id];
        state.error = action.payload;
      })

      // --- Delete Todo ---
      .addCase(deleteTodoAsync.pending, (state, action) => {
        state.actionLoading[action.meta.arg] = true;
      })
      .addCase(deleteTodoAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
        delete state.actionLoading[action.payload];
      })
      .addCase(deleteTodoAsync.rejected, (state, action) => {
        delete state.actionLoading[action.meta.arg];
        state.error = action.payload;
      });
  },
});

// Export actions for dispatch
export const { setFilter, clearError, clearTodos } = todosSlice.actions;

// Selectors — encapsulate state shape from components
export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;
export const selectTodosStatus = (state) => state.todos.status;
export const selectTodosError = (state) => state.todos.error;
export const selectActionLoading = (state) => state.todos.actionLoading;

export const selectFilteredTodos = (state) => {
  const { items, filter } = state.todos;
  switch (filter) {
    case 'active':
      return items.filter((todo) => todo.status !== 'completed');
    case 'completed':
      return items.filter((todo) => todo.status === 'completed');
    default:
      return items;
  }
};

export const selectTodoStats = (state) => {
  const items = state.todos.items;
  return {
    total: items.length,
    completed: items.filter((t) => t.status === 'completed').length,
    active: items.filter((t) => t.status !== 'completed').length,
  };
};

export default todosSlice.reducer;
