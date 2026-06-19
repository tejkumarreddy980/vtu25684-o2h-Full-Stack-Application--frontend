import React, { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!title.trim()) next.title = 'Title is required.';
    if (description.trim().length < 20) next.description = 'At least 20 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ title: title.trim(), description: description.trim(), status });
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setErrors({});
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <div className="form-field">
        <label>Task Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter task title" />
        {errors.title && <p className="error-text">{errors.title}</p>}
      </div>

      <div className="form-field">
        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="5" placeholder="Enter details (20+ chars)" />
        {errors.description && <p className="error-text">{errors.description}</p>}
      </div>

      <div className="form-field">
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>In Progress</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary">Add Task</button>
    </form>
  );
}
