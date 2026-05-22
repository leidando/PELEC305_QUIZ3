import React, { useEffect, useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/tasks/';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = { title: title.trim(), is_completed: false };
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (res.ok) {
        const created = await res.json();
        setTasks(prev => [created, ...prev]);
        setTitle('');
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleCompletion(task) {
    try {
      const res = await fetch(`${API_URL}${task.id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_completed: !task.is_completed }),
      });
      if (res.ok) {
        const updated = await res.json();
        setTasks(prev => prev.map(item => (item.id === updated.id ? updated : item)));
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <form onSubmit={addTask} className="add-form">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className={task.is_completed ? 'done' : ''}>
              <span>{task.title}</span>
              <div className="task-actions">
                <span className="badge">{task.is_completed ? 'Done' : 'Pending'}</span>
                <button
                  className="toggle-btn"
                  onClick={() => toggleCompletion(task)}
                >
                  {task.is_completed ? 'Undo' : 'Mark Done'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
