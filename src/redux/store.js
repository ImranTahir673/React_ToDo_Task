import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';
import usersReducer from './usersSlice';

/**
 * Redux Store — configured with configureStore from Redux Toolkit.
 * Combines todosSlice and usersSlice into a single store.
 * configureStore automatically sets up Redux DevTools and thunk middleware.
 */
const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer,
  },
});

// Subscribe to store changes to persist todos to localStorage
store.subscribe(() => {
  const { todos } = store.getState();
  try {
    localStorage.setItem('react-todo-tasks', JSON.stringify(todos.items));
  } catch (error) {
    console.error('Failed to save todos to localStorage', error);
  }
});

export default store;
