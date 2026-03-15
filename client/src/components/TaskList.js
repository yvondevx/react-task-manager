import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddTask from './AddTask';
import { Container, Button, ListGroup, Form } from 'react-bootstrap';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/tasks', {
          headers: { 'x-auth-token': token }
        });
        setTasks(res.data);
      } catch (err) {
        console.error('Failed to fetch tasks', err);
        // Handle error, e.g., redirect to login if unauthorized
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/';
        }
      }
    };
    fetchTasks();
  }, []);

  const deleteTask = async id => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { 'x-auth-token': token }
      });
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error('Failed to delete task', err);
    }
  };

  const toggleComplete = async id => {
    try {
      const token = localStorage.getItem('token');
      const task = tasks.find(t => t._id === id);
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        completed: !task.completed
      }, {
        headers: { 'x-auth-token': token }
      });
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error('Failed to update task', err);
    }
  };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">My Tasks</h1>
        <Button variant="outline-danger" onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}>Logout</Button>
      </div>
      <AddTask setTasks={setTasks} tasks={tasks} />
      <ListGroup variant="flush" className="shadow-sm rounded">
        {tasks.map(task => (
          <ListGroup.Item key={task._id} className="d-flex justify-content-between align-items-center bg-white">
            <div className="d-flex align-items-center gap-3">
              <Form.Check type="checkbox" checked={task.completed} onChange={() => toggleComplete(task._id)} className="me-2" style={{ transform: 'scale(1.2)' }} />
              <div>
                <span style={{ textDecoration: task.completed ? 'line-through' : 'none', fontWeight: '500' }}>{task.title}</span>
                {task.description && <div className="text-muted small">{task.description}</div>}
              </div>
            </div>
            <Button variant="outline-danger" size="sm" onClick={() => deleteTask(task._id)}>Delete</Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
};

export default TaskList;