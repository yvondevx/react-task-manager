import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddTask from './AddTask';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { 'x-auth-token': token }
      });
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  const deleteTask = async id => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { 'x-auth-token': token }
    });
    setTasks(tasks.filter(task => task._id !== id));
  };

  const toggleComplete = async id => {
    const token = localStorage.getItem('token');
    const task = tasks.find(t => t._id === id);
    const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, {
      completed: !task.completed
    }, {
      headers: { 'x-auth-token': token }
    });
    setTasks(tasks.map(t => t._id === id ? res.data : t));
  };

  return (
    <div>
      <h1>Tasks</h1>
      <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}>Logout</button>
      <AddTask setTasks={setTasks} tasks={tasks} />
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task._id)} />
            {task.title} - {task.description}
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;