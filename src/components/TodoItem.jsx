import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTodoAsync, deleteTodoAsync, selectActionLoading } from '../redux/todosSlice';

/**
 * TodoItem represents an individual task card.
 * Uses async thunks for toggle and delete operations via the API.
 * Uses task.title (from MongoDB) instead of task.text.
 */
function TodoItem({ task }) {
  const dispatch = useDispatch();
  const actionLoading = useSelector(selectActionLoading);
  const isLoading = actionLoading[task._id];
  const isCompleted = task.status === 'completed';

  return (
    <div className={`todo-item ${isCompleted ? 'completed' : ''} ${isLoading ? 'todo-item--loading' : ''}`}>
      <div className="todo-item-content">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={() =>
              dispatch(
                toggleTodoAsync({ id: task._id, currentStatus: task.status })
              )
            }
            disabled={isLoading}
            aria-label={`Mark "${task.title}" as ${isCompleted ? 'incomplete' : 'complete'}`}
          />
          <span className="custom-checkbox"></span>
        </label>
        <span className="todo-text" title={task.title}>
          {task.title}
        </span>
      </div>
      
      <button
        onClick={() => dispatch(deleteTodoAsync(task._id))}
        className="delete-button"
        title="Delete task"
        disabled={isLoading}
        aria-label={`Delete task "${task.title}"`}
      >
        {isLoading ? (
          <div className="btn-spinner btn-spinner--small"></div>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        )}
      </button>
    </div>
  );
}

export default TodoItem;
