import React, { useEffect, useState } from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function Profile({ username }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(API + '/api/posts/user/' + username).then(r=>r.json()).then(setData);
  }, [username]);
  if (!data) return null;
  return (
    <div>
      <h2>@{data.user.username}</h2>
      <p>{data.user.bio}</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:8 }}>
        {data.posts.map(p => (
          <img key={p._id} src={API + p.imageUrl} alt="" style={{ width:'100%', aspectRatio:'1/1', objectFit:'cover' }} />
        ))}
      </div>
    </div>
  );
}