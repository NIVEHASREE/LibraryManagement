import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StudentLogin = ({ setUser }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Correctly initialize navigate hook

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:8000/student_login', formData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('studentId', res.data.student.id); // Save student ID if needed
    setUser(res.data.student);
    setMessage('Login successful');
    navigate("/studenthome");
  } catch (err) {
    setMessage(err.response?.data?.error || 'Login failed');
    navigate("/studenthome");
  }
};

  return (
    <div className="app-container">
      <div className="full-height-center">
        <div className="hero-box">
          <h2 className="hero-title">Student Login</h2>
          <form onSubmit={handleSubmit} className="actions-grid">
            <input
              className="search-input"
              name="email"
              type="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              className="search-input"
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <button className="my-library-btn" type="submit">Login</button>
          </form>
          {message && <p>{message}</p>} {/* Display the login status */}
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
