import React from "react";
import "../../styles/AppForm.css";
import axios from "axios";
import Home from "../general/Home";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // const formData = new FormData(e.target);
    // const email = formData.get("email")?.trim();
    // const password = formData.get("password")?.trim();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );

    console.log(response.data);

    navigate("/");
  };

  return (
    <div className="form-container">
      <div className="form-title">User Login</div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            name="email"
            className="form-input"
            type="email"
            placeholder="Enter your email"
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            name="password"
            className="form-input"
            type="password"
            placeholder="Enter password"
            autoComplete="off"
          />
        </div>
        <button className="form-btn" type="submit">
          Login
        </button>
        <a className="form-link" href="/user/register">
          Don't have an account? Register
        </a>
      </form>
    </div>
  );
}

