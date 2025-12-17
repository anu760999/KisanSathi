import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const RegisterPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // 👈 for redirecting to Home

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setMessage(""); // Clear message when switching
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (isLogin) {
        // 🔹 LOGIN request
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          email: formData.email,
          password: formData.password,
        });

        // ✅ Store user name in localStorage for Home.jsx
        localStorage.setItem("userName", res.data.user?.name || "Farmer");

        setMessage(res.data.message || "Login successful ✅");

        // ✅ Redirect to Home after 1 second
        setTimeout(() => navigate("/home"), 1000);
      } else {
        // 🔹 REGISTER request
        const res = await axios.post("http://localhost:5000/api/auth/register", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        });
        setMessage(res.data.message || "Registration successful ✅");
        setTimeout(() => setIsLogin(true), 1500); // Auto switch to login after success
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Something went wrong. Try again ❌"
      );
    }
  };

  return (
    <div className="register-container">
      <div className="form-box">
        <div className="form-toggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        {isLogin ? (
          <form className="form login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input
              type="email"
              name="email"
              placeholder="Email or Regd No"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <button type="submit">Login</button>
            <p className="form-note">
              Don't have an account? <span onClick={toggleForm}>Sign up</span>
            </p>
            {message && <p className="message">{message}</p>}
          </form>
        ) : (
          <form className="form signup-form" onSubmit={handleSubmit}>
            <h2>Sign Up</h2>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
            <button type="submit">Register</button>
            <p className="form-note">
              Already have an account? <span onClick={toggleForm}>Login</span>
            </p>
            {message && <p className="message">{message}</p>}
          </form>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
