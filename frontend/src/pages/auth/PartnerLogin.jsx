import React from 'react';
import '../../styles/AppForm.css';
import axios from "axios"
import { useNavigate } from "react-router-dom";

export default function PartnerLogin() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    await axios.post("http://localhost:3000/api/auth/food-partner/login", {
      email,
      password
    }, {
      withCredentials: true
    })

    navigate("/create-food");


  }

  return (
    <div className="form-container">
      <div className="form-title">Food Partner Login</div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input name="email" className="form-input" type="email" placeholder="Enter email" autoComplete="off" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input name="password" className="form-input" type="password" placeholder="Enter password" autoComplete="off" />
        </div>
        <button className="form-btn" type="submit">Login</button>
        <a className="form-link" href="/food-partner/register">Become a partner? Register</a>
      </form>
    </div>
  );
}
