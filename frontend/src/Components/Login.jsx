import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Login() {
  const BASE_URL = "http://127.0.0.1:8000/";
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleFormSubmit = (event) => {
    event.preventDefault();
    fetch(`${BASE_URL}login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(response => response.json())
      .then(data => {
        console.log('Success:', data);

        if (data.token) {
          localStorage.setItem("token", data.token);
          navigate("/chat");

        } else {
          alert("Login failed. Please check your credentials.");
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        alert("Something went wrong. Try again!");
      });
  };

  return (
    <div className='container text-center'>
      <form onSubmit={handleFormSubmit}>
        <div className='mt-3'>
          <TextField
            id="email"
            type='email'
            label="Email"
            variant="outlined"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div className='mt-3'>
          <TextField
            id="password"
            type='password'
            label="Password"
            variant="outlined"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>
        <div className='mt-3'>
          <Button type="submit" variant="contained">Login</Button>
        </div>
      </form>
    </div>
  );
}

export default Login;
