import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilteredTodos,
  selectFilter,
  selectTodosStatus,
  selectTodosError,
  fetchTodos,
} from '../redux/todosSlice';
import TodoItem from './TodoItem';

/**
 * TodoList renders the array of tasks from the Redux store.
 * Fetches tasks from the API on mount via fetchTodos thunk.
 * Shows loading spinner while fetching and error messages on failure.
 */
function TodoList() {
  const dispatch = useDispatch();
  const filteredTodos = useSelector(selectFilteredTodos);
  const currentFilter = useSelector(selectFilter);
  const status = useSelector(selectTodosStatus);
  const error = useSelector(selectTodosError);

  // Fetch todos from API on component mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  // Loading state
  if (status === 'loading') {
    return (
      <div className="todo-empty-state">
        <div className="spinner"></div>
        <p>Loading your tasks...</p>
      </div>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <div className="todo-empty-state todo-error-state">
        <span className="empty-icon" role="img" aria-label="Error">
          ⚠️
        </span>
        <p>{error || 'Failed to load tasks'}</p>
        <button
          className="todo-retry-btn"
          onClick={() => dispatch(fetchTodos())}
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (filteredTodos.length === 0) {
    const emptyMessages = {
      all: 'No tasks yet! Add your first task above.',
      active: 'No active tasks — everything is completed! 🎉',
      completed: 'No completed tasks yet — keep going!',
    };

    return (
      <div className="todo-empty-state">
        <span className="empty-icon" role="img" aria-label="Inbox is empty">
          ✨
        </span>
        <p>{emptyMessages[currentFilter]}</p>
      </div>
    );
  }

  // When filter is 'all', split into active + completed sections
  if (currentFilter === 'all') {
    const activeTasks = filteredTodos.filter(
      (task) => task.status !== 'completed'
    );
    const completedTasks = filteredTodos.filter(
      (task) => task.status === 'completed'
    );

    return (
      <div className="todo-list-container">
        {activeTasks.map((task) => (
          <TodoItem key={task._id} task={task} />
        ))}

        {completedTasks.length > 0 && (
          <>
            <div className="todo-section-header">
              <span>Completed</span>
              <span className="todo-section-badge">
                {completedTasks.length}
              </span>
            </div>
            {completedTasks.map((task) => (
              <TodoItem key={task._id} task={task} />
            ))}
          </>
        )}
      </div>
    );
  }

  // For 'active' or 'completed' filter — flat list
  return (
    <div className="todo-list-container">
      {filteredTodos.map((task) => (
        <TodoItem key={task._id} task={task} />
      ))}
    </div>
  );
}

export default TodoList;
