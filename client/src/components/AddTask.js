import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Card } from 'react-bootstrap';

const AddTask = ({ setTasks, tasks }) => {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const { title, description } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/tasks', formData, {
        headers: { 'x-auth-token': token }
      });
      setTasks([...tasks, res.data]);
      setFormData({ title: '', description: '' });
    } catch (err) {
      console.error('Failed to add task', err);
    }
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h4 className="mb-3">Add New Task</h4>
        <Form onSubmit={onSubmit}>
          <Form.Group className="mb-3">
            <Form.Control type="text" name="title" value={title} onChange={onChange} placeholder="Task Title" required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="text" name="description" value={description} onChange={onChange} placeholder="Description (Optional)" />
          </Form.Group>
          <Button variant="success" type="submit">Add Task</Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddTask;