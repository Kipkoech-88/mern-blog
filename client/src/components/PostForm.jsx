import React, { useState } from 'react';
import { createPost } from '../api/postService';
import { useNavigate } from 'react-router-dom';

export default function PostForm({ existing, postId }) {
  const [title, setTitle] = useState(existing?.title || '');
  const [body, setBody] = useState(existing?.body || '');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', title);
    fd.append('body', body);
    if (image) fd.append('image', image);
    try {
      if (existing) {
        // update not implemented in this small form
      } else {
        const p = await createPost(fd);
        navigate(`/posts/${p._id}`);
        return;
      }
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Body" required/>
      <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
      <button type="submit">Save</button>
    </form>
  );
}
