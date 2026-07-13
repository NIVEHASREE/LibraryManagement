import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'; 

const IndexPage = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container full-height-center">
      <div className="hero-box">
        <h1 className="hero-title">Welcome to the Library Management System</h1>
        <p className="hero-subtitle">Manage your books efficiently and keep track of rentals seamlessly.</p>
        <div className="button-group">
          <button className="my-library-btn" onClick={() => navigate('/librarian')}>Librarian</button>
          <button className="my-library-btn" onClick={() => navigate('/student')}>Student</button>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;
