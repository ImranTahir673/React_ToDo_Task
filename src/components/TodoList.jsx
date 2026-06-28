import React from 'react';
import TodoItem from './TodoItem';

/**
 * TodoList renders the array of tasks.
 * Implements conditional rendering to display an empty state message if the list is empty.
 */
function TodoList({ tasks, toggleComplete, deleteTask }) {
  // Conditional rendering for empty state
  if (tasks.length === 0) {
    return (
      <div className="todo-empty-state">
        <span className="empty-icon" role="img" aria-label="Inbox is empty">
          ✨
        </span>
        <p>No tasks yet! Add your first task above.</p>
      </div>
    );
  }

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="todo-list-container">
      {activeTasks.map((task) => (
        <TodoItem
          key={task.id} // Unique string key as required by React's rendering optimization
          task={task}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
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
              toggleComplete={toggleComplete}
              deleteTask={deleteTask}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default TodoList;
