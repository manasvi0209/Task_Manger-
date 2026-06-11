import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // 1. Fetch all tasks for this user from the backend
  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks.');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Handle creating a new task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title) return;

    try {
      const response = await axios.post(`${API_URL}/tasks`, { title, description });
      setTasks([response.data, ...tasks]); // Add new task to the top of the list
      setTitle('');
      setDescription('');
    } catch (err) {
      setError('Failed to create task.');
    }
  };

  // 3. Handle toggling a task between pending and completed
  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    try {
      const response = await axios.put(`${API_URL}/tasks/${id}`, { status: newStatus });
      setTasks(tasks.map((task) => (task._id === id ? response.data : task)));
    } catch (err) {
      setError('Failed to update task.');
    }
  };

  // 4. Handle deleting a task
  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Header Panel */}
      <div style={{ display: 'flex', justifyContent: 'beteen', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>
        <div>
          <h2>🎯 Task Manager Dashboard</h2>
          <p>Welcome back, <strong>{user?.name}</strong>!</p>
        </div>
        <button onClick={logout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Task Creation Form */}
      <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #eef' }}>
        <h3>Create a New Task</h3>
        <form onSubmit={handleCreateTask}>
          <input
            type="text"
            placeholder="Task Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <textarea
            placeholder="Task Description (optional)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc', height: '60px', resize: 'vertical' }}
          />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>+ Add Task</button>
        </form>
      </div>

      {/* Tasks List Display */}
      <h3>Your Tasks ({tasks.length})</h3>
      {tasks.length === 0 ? (
        <p style={{ color: '#777', fontStyle: 'italic' }}>No tasks found. Create one above to get started!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {tasks.map((task) => (
            <div key={task._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', border: '1px solid #ddd', borderRadius: '6px', backgroundColor: task.status === 'completed' ? '#f0fff4' : '#fff' }}>
              <div style={{ flex: 1, marginRight: '15px' }}>
                <h4 style={{ margin: '0 0 5px 0', textDecoration: task.status === 'completed' ? 'line-through' : 'none', color: task.status === 'completed' ? '#666' : '#000' }}>{task.title}</h4>
                {task.description && <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>{task.description}</p>}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handleToggleStatus(task._id, task.status)}
                  style={{ padding: '6px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', backgroundColor: task.status === 'completed' ? '#6c757d' : '#007bff', color: '#fff' }}
                >
                  {task.status === 'completed' ? 'Undo' : 'Complete'}
                </button>
                <button 
                  onClick={() => handleDeleteTask(task._id)}
                  style={{ padding: '6px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#dc3545', color: '#fff' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;