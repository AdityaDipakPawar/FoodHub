import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/AppForm.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserRegister() {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // const firstName = e.target.name.value;
    const formData = new FormData(e.target);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const password = formData.get('password')?.trim();
    console.log(name, email, password);

    const response = await axios.post("http://localhost:3000/api/auth/user/register", {
      fullName: name,
      email,
      password
    }, {
      withCredentials: true  // this stores token in cookies
    });

    console.log(response.data);

    navigate("/");
  };





  return (
    <div className="form-container">
      <div className="form-title">User Register</div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input id="name" name="name" className="form-input" type="text" placeholder="Enter your name" autoComplete="off" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input name="email" className="form-input" type="email" placeholder="Enter your email" autoComplete="off" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input name="password" className="form-input" type="password" placeholder="Enter password" autoComplete="off" />
        </div>
        <button className="form-btn" type="submit">Register</button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.75rem' }}>
          <Link className="form-link" to="/user/login">Already have an account? Login</Link>
          <Link className="form-link" to="/food-partner/register">Register as Food Partner</Link>
        </div>
      </form>
    </div>
  );
}
