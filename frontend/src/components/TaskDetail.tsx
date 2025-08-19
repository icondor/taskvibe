import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { taskApi } from '../services/api';
import { Task } from '../types/Task';
import './TaskDetail.css';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchTask(parseInt(id));
    }
  }, [id]);

  const fetchTask = async (taskId: number) => {
    try {
      setLoading(true);
      const data = await taskApi.getTaskById(taskId);
      setTask(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch task');
      console.error('Error fetching task:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!task || !window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskApi.deleteTask(task.id!);
      navigate('/tasks');
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'No due date set';
    return new Date(dateString).toLocaleString();
  };

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return <div className="loading">Loading task...</div>;
  }

  if (error || !task) {
    return (
      <div className="error-container">
        <div className="error">{error || 'Task not found'}</div>
        <Link to="/tasks" className="btn btn-primary">Back to Tasks</Link>
      </div>
    );
  }

  return (
    <div className="task-detail">
      <div className="detail-container">
        <div className="detail-header">
          <h2>Task Details</h2>
          <div className="header-actions">
            <Link to="/tasks" className="btn btn-secondary">
              Back to Tasks
            </Link>
            <Link to={`/tasks/${task.id}/edit`} className="btn btn-primary">
              Edit Task
            </Link>
            <button onClick={handleDelete} className="btn btn-danger">
              Delete Task
            </button>
          </div>
        </div>

        <div className="task-info-grid">
          <div className="info-card">
            <h3>Task Information</h3>
            <div className="info-item">
              <label>ID:</label>
              <span>{task.id}</span>
            </div>
            <div className="info-item task-description">
              <label>Description:</label>
              <span>{task.task}</span>
            </div>
            <div className="info-item">
              <label>Due Date:</label>
              <span className={isOverdue(task.dueDate) ? 'overdue' : ''}>
                {formatDate(task.dueDate)}
              </span>
            </div>
            {isOverdue(task.dueDate) && (
              <div className="overdue-warning">
                ⚠️ This task is overdue!
              </div>
            )}
          </div>

          <div className="info-card">
            <h3>Timestamps</h3>
            <div className="info-item">
              <label>Created:</label>
              <span>
                {task.createdAt 
                  ? new Date(task.createdAt).toLocaleString()
                  : 'N/A'
                }
              </span>
            </div>
            <div className="info-item">
              <label>Last Updated:</label>
              <span>
                {task.updatedAt 
                  ? new Date(task.updatedAt).toLocaleString()
                  : 'N/A'
                }
              </span>
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/tasks/${task.id}/edit`} className="btn btn-primary">
            Edit Task
          </Link>
          <Link to="/tasks" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
