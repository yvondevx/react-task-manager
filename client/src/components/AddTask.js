import React, { useState } from 'react';
import axios from 'axios';

const AddTask = ({ setTasks, tasks }) => {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const { title, description } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const res = await axios.post('http://localhost:5000/api/tasks', formData, {
      headers: { 'x-auth-token': token }
    });
    setTasks([...tasks, res.data]);
    setFormData({ title: '', description: '' });
  };

  return (
    <div>
      <h2>Add Task</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="title" value={title} onChange={onChange} placeholder="Title" required />
        <input type="text" name="description" value={description} onChange={onChange} placeholder="Description" />
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
};

export default AddTask;