
import React, { useEffect, useState } from 'react';
import { X, CalendarDays, Plus, Save } from 'lucide-react';

const initialForm = {
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: '',
  status: 'Pending'
};

const TaskForm = ({ task, onSave, onClose }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    setFormData(task ? { ...initialForm, ...task } : initialForm);
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim()
    });
  };

  return (
    <div className="task-modal-overlay" onClick={onClose}>
      <div
        className="task-modal animate-fade"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
      >
        <div className="task-modal-header">
          <div>
            <span className="form-eyebrow">
              TASK MANAGEMENT
            </span>
            <h2 id="task-form-title">
              {task ? 'Edit Task' : 'Create New Task'}
            </h2>
            <p>
              {task
                ? 'Update your task details below.'
                : 'Add something meaningful to your day.'}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">

          <div className="form-group">
            <label htmlFor="task-title">Task Title *</label>
            <input
              id="task-title"
              name="title"
              type="text"
              placeholder="e.g. Complete project documentation"
              value={formData.title}
              onChange={handleChange}
              maxLength={100}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              name="description"
              placeholder="Describe what needs to be done..."
              value={formData.description}
              onChange={handleChange}
              rows={4}
              maxLength={500}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-status">Status</label>
              <select
                id="task-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-date">
              <CalendarDays size={15} />
              Due Date
            </label>
            <input
              id="task-date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="task-form-actions">
            <button
              type="button"
              className="form-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="form-save-btn">
              {task ? <Save size={17} /> : <Plus size={17} />}
              {task ? 'Update Task' : 'Create Task'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default TaskForm;