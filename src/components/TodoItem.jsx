import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/todosSlice';

/**
 * TodoItem represents an individual task card.
 * It provides custom checkbox styles, status toggling, and task removal.
 * 
 * Migration: prop-drilled toggleComplete/deleteTask → Redux useDispatch
 * Still receives the task object as a prop for rendering data.
 */
function TodoItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="todo-item-content">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => dispatch(toggleTodo(task.id))}
            aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />
          <span className="custom-checkbox"></span>
        </label>
        <span className="todo-text" title={task.text}>
          {task.text}
        </span>
      </div>
      
      <button
        onClick={() => dispatch(deleteTodo(task.id))}
        className="delete-button"
        title="Delete task"
        aria-label={`Delete task "${task.text}"`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </div>
  );
}

export default TodoItem;
