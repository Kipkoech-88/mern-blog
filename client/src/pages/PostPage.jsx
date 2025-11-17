import React, { useEffect, useState, useContext } from 'react';
import { getPost, addComment } from '../api/postService';
import { AuthContext } from '../context/AuthContext';
import { useParams } from 'react-router-dom';

export default function PostPage(){
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(()=> { getPost(id).then(setPost); }, [id]);

  const handleComment = async () => {
    if (!comment) return;
    const updated = await addComment(id, comment);
    setPost(updated);
    setComment('');
  }

  if (!post) return <div>Loading...</div>;
  return (
    <div>
      <h2>{post.title}</h2>
      <p>by {post.author?.username}</p>
      {post.imageUrl && <img src={(import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api','') : '') + post.imageUrl} alt="" style={{maxWidth:400}} />}
      <p>{post.body}</p>

      <h4>Comments</h4>
      <ul>
        {post.comments.map(c => (
          <li key={c._id}><strong>{c.author?.username}</strong>: {c.content}</li>
        ))}
      </ul>

      {user ? (
        <div>
          <textarea value={comment} onChange={e=>setComment(e.target.value)} />
          <button onClick={handleComment}>Add comment</button>
        </div>
      ) : <p>Login to comment</p>}
    </div>
  );
}
