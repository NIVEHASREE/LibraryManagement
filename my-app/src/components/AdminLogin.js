import React, { useState } from "react";
import axios from "axios";
import '../App.css';
const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8000/admin_login", {
        email,
        password,
      });

      if (res.data.message === "Admin login successful") {
        setMessage("Login successful");
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "/adminhome";
      }
    } catch (err) {
      setMessage("Invalid credentials");
    }
  };

  return (
    <div className="app-container full-height-center">
      <div className="hero-box">
        <h2 className="hero-title">Admin Login</h2>
        <form onSubmit={handleLogin} className="actions-grid">
          <input
            type="email"
            className="search-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="search-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="my-library-btn" type="submit">
            Login
          </button>
        </form>
        {message && <p style={{ marginTop: "1rem", color: "#dc2626" }}>{message}</p>}
      </div>
    </div>
  );
};

export default AdminLogin;
