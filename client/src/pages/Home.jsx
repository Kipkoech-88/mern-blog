import React, { useEffect, useState } from 'react';
import { getPosts } from '../api/postService';
import { Link } from 'react-router-dom';

export default function Home(){
  const [posts, setPosts] = useState([]);
  useEffect(()=> { getPosts().then(setPosts); }, []);
  return (
    <div>
      <h1>Posts</h1>
      {posts.map(p => (
        <div key={p._id} style={{border:'1px solid #eee', padding:10, marginBottom:10}}>
          <Link to={`/posts/${p._1d || p._id}`}><h3>{p.title}</h3></Link>
          <p>by {p.author?.username} — {new Date(p.createdAt).toLocaleString()}</p>
          {p.imageUrl && <img src={(import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api','') : '') + p.imageUrl} alt="" style={{maxWidth:200}} />}
          <p>{p.body.slice(0,200)}...</p>
        </div>
      ))}
    </div>
  );
}
