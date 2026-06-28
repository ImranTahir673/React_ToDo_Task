import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

/**
 * App is the core container managing the overall application state,
 * local storage synchronization, and handlers for managing tasks.
 */
function App() {
  // Use lazy state initialization to read from localStorage only on initial load
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('react-todo-tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error('Failed to parse tasks from localStorage', error);
      return [];
    }
  });

  // Sync tasks state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('react-todo-tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage', error);
    }
  }, [tasks]);

  // Handler to add a new task
  const addTask = (text) => {
    const newTask = {
      // crypto.randomUUID() generates a highly unique string. Fallback to Date.now().toString()
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text,
      completed: false
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // Handler to toggle completion status of a task
  const toggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handler to delete a task
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Calculate task statistics for positive feedback/UX info
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <main className="todo-app" id="todo-app-container">
      <header className="todo-header">
        <h1>Task Flow</h1>
        <p>
          {totalCount === 0
            ? 'Organize your day, one task at a time.'
            : `${completedCount} of ${totalCount} tasks completed`}
        </p>
      </header>

      <TodoForm addTask={addTask} />

      <TodoList
        tasks={tasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
      />
    </main>
  );
}

export default App;
