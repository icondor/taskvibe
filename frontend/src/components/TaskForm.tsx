import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { taskApi } from '../services/api';
import { Task } from '../types/Task';
import './TaskForm.css';

const TaskForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState<Task>({
    task: '',
    dueDate: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    if (isEditing && id) {
      fetchTask(parseInt(id));
    }
  }, [id, isEditing]);

  const fetchTask = async (taskId: number) => {
    try {
      setLoading(true);
      const task = await taskApi.getTaskById(taskId);
      setFormData({
        task: task.task,
        dueDate: task.dueDate ? formatDateForInput(task.dueDate) : '',
      });
    } catch (err) {
      console.error('Error fetching task:', err);
      navigate('/tasks');
    } finally {
      setLoading(false);
    }
  };

  const formatDateForInput = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.task.trim()) {
      newErrors.task = 'Task description is required';
    }

    if (formData.dueDate) {
      const selectedDate = new Date(formData.dueDate);
      const now = new Date();
      
      if (isNaN(selectedDate.getTime())) {
        newErrors.dueDate = 'Invalid date format';
      } else if (selectedDate < now) {
        newErrors.dueDate = 'Due date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSubmitLoading(true);

      const taskData = {
        ...formData,
        dueDate: formData.dueDate || undefined,
      };

      if (isEditing && id) {
        await taskApi.updateTask(parseInt(id), taskData);
      } else {
        await taskApi.createTask(taskData);
      }

      navigate('/tasks');
    } catch (err: any) {
      console.error('Error saving task:', err);
      if (err.response?.data?.error) {
        setErrors({ submit: err.response.data.error });
      } else {
        setErrors({ submit: 'Failed to save task' });
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  if (loading) {
    return <div className="loading">Loading task...</div>;
  }

  return (
    <div className="task-form">
      <div className="form-container">
        <h2>{isEditing ? 'Edit Task' : 'Create New Task'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="task">Task Description *</label>
            <textarea
              id="task"
              name="task"
              value={formData.task}
              onChange={handleChange}
              className={errors.task ? 'error' : ''}
              placeholder="Enter task description"
              rows={4}
              required
            />
            {errors.task && <span className="error-message">{errors.task}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date & Time (Optional)</label>
            <input
              type="datetime-local"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={errors.dueDate ? 'error' : ''}
              min={new Date().toISOString().slice(0, 16)}
            />
            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
            <small className="form-help">Leave empty if no due date is needed</small>
          </div>

          {errors.submit && (
            <div className="error-message submit-error">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="btn btn-secondary"
              disabled={submitLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitLoading}
            >
              {submitLoading ? 'Saving...' : (isEditing ? 'Update Task' : 'Create Task')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
