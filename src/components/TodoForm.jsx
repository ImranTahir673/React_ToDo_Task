import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/todosSlice';

/**
 * TodoForm handles input fields, local input state, validation,
 * and dispatches an addTodo Redux action when a valid task is submitted.
 * 
 * Migration: prop-drilled addTask → Redux useDispatch + addTodo action
 */
function TodoForm() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Trim text to verify if it is empty or only whitespaces
    const trimmedText = text.trim();
    
    if (!trimmedText) {
      setError('Task text cannot be empty.');
      return;
    }
    
    // Dispatch Redux action instead of calling prop function
    dispatch(addTodo(trimmedText));
    
    // Reset local form states
    setText('');
    setError('');
  };

  const handleInputChange = (e) => {
    setText(e.target.value);
    // Dynamically clear validation error if user types
    if (error) {
      setError('');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="todo-input-wrapper">
          <input
            type="text"
            className="todo-input"
            value={text}
            onChange={handleInputChange}
            placeholder="Add a new task..."
            aria-label="New task input"
          />
        </div>
        <button type="submit" className="todo-button">
          Add Task
        </button>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export default TodoForm;
