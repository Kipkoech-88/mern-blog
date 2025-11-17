import React, { useState, useContext } from 'react';
import { register as apiRegister } from '../api/authService';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRegister({ username, email, password });
      login(data);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
      <button type="submit">Register</button>
    </form>
  );
}
