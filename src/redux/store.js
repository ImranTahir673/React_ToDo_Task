import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';
import usersReducer from './usersSlice';

/**
 * Redux Store — configured with configureStore from Redux Toolkit.
 * Combines todosSlice and usersSlice into a single store.
 * configureStore automatically sets up Redux DevTools and thunk middleware.
 * 
 * Note: localStorage subscription removed — todos are now persisted
 * in MongoDB via the Express backend API.
 */
const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer,
  },
});

export default store;
