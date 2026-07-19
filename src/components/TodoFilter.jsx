import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter, selectFilter } from '../redux/todosSlice';

/**
 * TodoFilter — filter bar for todos.
 * Reads current filter from Redux store via useSelector
 * and dispatches setFilter action via useDispatch.
 */
function TodoFilter() {
  const currentFilter = useSelector(selectFilter);
  const dispatch = useDispatch();

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div className="todo-filter" role="tablist" aria-label="Filter todos">
      {filters.map((f) => (
        <button
          key={f.key}
          role="tab"
          aria-selected={currentFilter === f.key}
          className={`filter-btn ${currentFilter === f.key ? 'filter-btn--active' : ''}`}
          onClick={() => dispatch(setFilter(f.key))}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
