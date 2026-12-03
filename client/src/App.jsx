import { useState, useEffect } from 'react';
import './App.css';

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // READ: load tasks once when the page opens
  useEffect(() => {
    async function loadTasks() {
      try {
        const res = await fetch(`${API}/api/tasks`);
        if (!res.ok) throw new Error('Could not load tasks');
        setTasks(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  // CREATE
  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await fetch(`${API}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
      if (!res.ok) throw new Error('Could not add task');
      const newTask = await res.json();
      setTasks(prev => [newTask, ...prev]);
      setTitle('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  // UPDATE
  async function toggleTask(task) {
    try {
      const res = await fetch(`${API}/api/tasks/${task._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done: !task.done })
      });
      if (!res.ok) throw new Error('Could not update task');
      const updated = await res.json();
      setTasks(prev => prev.map(t => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  // DELETE
  async function deleteTask(id) {
    try {
      const res = await fetch(`${API}/api/tasks/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not delete task');
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className='app'>
      <h1>Task Manager</h1>

      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder='What needs doing?'
        />
        <button type='submit'>Add</button>
      </form>

      {error && <p className='error'>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && tasks.length === 0 && <p>No tasks yet. Add one!</p>}

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <span
              onClick={() => toggleTask(task)}
              className={task.done ? 'done' : ''}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}