import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredTodos, selectFilter } from '../redux/todosSlice';
import TodoItem from './TodoItem';

/**
 * TodoList renders the array of tasks from the Redux store.
 * Uses useSelector to read filtered todos — no prop dependencies needed.
 * 
 * Migration: prop-drilled tasks/toggleComplete/deleteTask →
 * Redux useSelector + selectFilteredTodos selector
 */
function TodoList() {
  const filteredTodos = useSelector(selectFilteredTodos);
  const currentFilter = useSelector(selectFilter);

  // Conditional rendering for empty state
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
    const activeTasks = filteredTodos.filter((task) => !task.completed);
    const completedTasks = filteredTodos.filter((task) => task.completed);

    return (
      <div className="todo-list-container">
        {activeTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
          />
        ))}

        {completedTasks.length > 0 && (
          <>
            <div className="todo-section-header">
              <span>Completed</span>
              <span className="todo-section-badge">{completedTasks.length}</span>
            </div>
            {completedTasks.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
              />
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
        <TodoItem
          key={task.id}
          task={task}
        />
      ))}
    </div>
  );
}

export default TodoList;
