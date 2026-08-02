import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodoAsync, selectTodosError, clearError } from '../redux/todosSlice';

/**
 * TodoForm handles input fields, local input state, validation,
 * and dispatches an addTodoAsync thunk to create a task via the API.
 */
function TodoForm() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const apiError = useSelector(selectTodosError);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const trimmedText = text.trim();
    
    if (!trimmedText) {
      setError('Task text cannot be empty.');
      return;
    }

    setSubmitting(true);
    try {
      await dispatch(addTodoAsync(trimmedText)).unwrap();
      setText('');
      setError('');
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to add task');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setText(e.target.value);
    if (error) setError('');
    if (apiError) dispatch(clearError());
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
            disabled={submitting}
          />
        </div>
        <button type="submit" className="todo-button" disabled={submitting}>
          {submitting ? (
            <>
              <div className="btn-spinner"></div>
              Adding...
            </>
          ) : (
            'Add Task'
          )}
        </button>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export default TodoForm;
