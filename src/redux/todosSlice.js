import { createSlice } from '@reduxjs/toolkit';

/**
 * todosSlice — Redux Toolkit Slice #1
 * Manages all todo CRUD operations using Redux instead of prop-drilling.
 * Demonstrates createSlice with reducers and initial state.
 */

// Load initial state from localStorage
const loadTodosFromStorage = () => {
  try {
    const saved = localStorage.getItem('react-todo-tasks');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: loadTodosFromStorage(),
    filter: 'all', // 'all' | 'active' | 'completed'
  },
  reducers: {
    /**
     * addTodo — adds a new todo item to the beginning of the list
     * @param {string} action.payload — the todo text
     */
    addTodo: (state, action) => {
      const newTodo = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now().toString(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newTodo);
    },

    /**
     * toggleTodo — toggles the completed status of a todo
     * @param {string} action.payload — the todo id
     */
    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    /**
     * deleteTodo — removes a todo from the list
     * @param {string} action.payload — the todo id
     */
    deleteTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    /**
     * setFilter — sets the active filter for displaying todos
     * @param {string} action.payload — 'all' | 'active' | 'completed'
     */
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

// Export actions for dispatch
export const { addTodo, toggleTodo, deleteTodo, setFilter } = todosSlice.actions;

// Selectors — encapsulate state shape from components
export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;
export const selectFilteredTodos = (state) => {
  const { items, filter } = state.todos;
  switch (filter) {
    case 'active':
      return items.filter((todo) => !todo.completed);
    case 'completed':
      return items.filter((todo) => todo.completed);
    default:
      return items;
  }
};
export const selectTodoStats = (state) => {
  const items = state.todos.items;
  return {
    total: items.length,
    completed: items.filter((t) => t.completed).length,
    active: items.filter((t) => !t.completed).length,
  };
};

export default todosSlice.reducer;
