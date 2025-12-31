import React from "react";
import { Link } from "react-router-dom";
import "../../styles/AppForm.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PartnerRegister() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    await axios.post("http://localhost:3000/api/auth/food-partner/register", {
      name,
      email,
      password
    },
  {
    withCredentials: true
  })

  navigate("/create-food");

  };

  return (
    <div className="form-container">
      <div className="form-title">Food Partner Register</div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Restaurant Name</label>
          <input
            name="name"
            className="form-input"
            type="text"
            placeholder="Enter restaurant name"
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            name="email"
            className="form-input"
            type="email"
            placeholder="Enter email"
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
          Register
        </button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
            marginTop: "0.75rem",
          }}
        >
          <Link className="form-link" to="/food-partner/login">
            Already a partner? Login
          </Link>
          <Link className="form-link" to="/user/register">
            Register as Normal User
          </Link>
        </div>
      </form>
    </div>
  );
}
