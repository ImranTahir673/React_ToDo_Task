import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTodoStats } from './redux/todosSlice';
import Navbar from './components/Navbar';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import UsersPanel from './components/UsersPanel';

/**
 * TodosPage — the main todos view.
 * Uses Redux for state (via TodoForm, TodoFilter, TodoList).
 */
function TodosPage() {
  const stats = useSelector(selectTodoStats);

  return (
    <div className="page-container">
      <div className="page-card">
        <header className="page-header">
          <div className="page-header-text">
            <h2>My Tasks</h2>
            <p>
              {stats.total === 0
                ? 'Organize your day, one task at a time.'
                : `${stats.completed} of ${stats.total} tasks completed`}
            </p>
          </div>
          {stats.total > 0 && (
            <div className="stats-ring">
              <svg viewBox="0 0 36 36" className="stats-ring-svg">
                <path
                  className="stats-ring-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stats-ring-fill"
                  strokeDasharray={`${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="stats-ring-text">
                {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
              </span>
            </div>
          )}
        </header>

        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
    </div>
  );
}

/**
 * UsersPage — the users directory view.
 * Demonstrates createAsyncThunk via UsersPanel.
 */
function UsersPage() {
  return (
    <div className="page-container">
      <UsersPanel />
    </div>
  );
}

/**
 * App is the layout shell with navigation and routing.
 * - Navbar uses Context API (ThemeContext + AuthContext)
 * - Routes render Redux-powered pages
 */
function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<TodosPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
