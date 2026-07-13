import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Correct hook for navigation
import '../App.css';

const StudentSignup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Correctly initialize navigate hook

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/student_signup', formData);
      setMessage(res.data.message);
      navigate('/studenthome')
    } catch (err) {
      setMessage(err.response?.data?.error || 'Signup failed');
    }
  };

  const handleLoginRedirect = () => {
    navigate('/studentlogin'); // Navigates to the login page on button click
  };

  return (
    <div className="app-container full-height-center">
      <div className="hero-box">
        <h2 className="hero-title">Student Signup</h2>
        <form onSubmit={handleSubmit} className="actions-grid">
          <input className="search-input" name="name" type="text" placeholder="Name" onChange={handleChange} required autoFocus />
          <input className="search-input" name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <input className="search-input" name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <button className="my-library-btn" type="submit">Signup</button>
        </form>
        {message && <p className="hero-subtitle">{message}</p>}
        <button className="my-library-btn my-library-btn-login" onClick={handleLoginRedirect}>Already have an account? Login</button>
      </div>
    </div>
  );
};

export default StudentSignup;
