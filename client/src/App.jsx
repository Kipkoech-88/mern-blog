import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import PostPage from './pages/PostPage';
import CreatePost from './pages/CreatePost';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{padding:10, borderBottom:'1px solid #ddd'}}>
          <Link to="/" style={{marginRight:10}}>Home</Link>
          <Link to="/create" style={{marginRight:10}}>Create</Link>
          <Link to="/login" style={{marginRight:10}}>Login</Link>
        </nav>
        <div style={{padding:20}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts/:id" element={<PostPage />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
