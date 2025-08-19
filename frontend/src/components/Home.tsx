import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <div className="home-content">
        <h1>Welcome to TaskVibe</h1>
        <p>A modern task management application built with Spring Boot and React</p>
        
        <div className="features">
          <div className="feature-card">
            <h3>Task Management</h3>
            <p>Create, edit, and organize your tasks efficiently</p>
          </div>
          <div className="feature-card">
            <h3>Due Date Tracking</h3>
            <p>Set optional due dates and never miss a deadline</p>
          </div>
          <div className="feature-card">
            <h3>Smart Search</h3>
            <p>Find tasks quickly with powerful search functionality</p>
          </div>
        </div>

        <div className="cta-buttons">
          <Link to="/tasks" className="btn btn-primary">
            View Tasks
          </Link>
          <Link to="/tasks/new" className="btn btn-secondary">
            Add New Task
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
