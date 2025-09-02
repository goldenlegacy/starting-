import React, { useEffect, useState } from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function Feed({ token }) {
  const [posts, setPosts] = useState([]);
  const refresh = () => fetch(API + '/api/posts').then(r=>r.json()).then(setPosts);
  useEffect(() => { refresh(); }, []);

  const like = async (id) => {
    if (!token) return alert('Login first');
    const res = await fetch(API + '/api/posts/' + id + '/like', { method:'POST', headers: { Authorization: 'Bearer ' + token }});
    if (res.ok) refresh();
  };

  return (
    <div style={{ display:'grid', gap:16 }}>
      {posts.map(p => (
        <article key={p._id} style={{ border:'1px solid #ddd', borderRadius:12, overflow:'hidden' }}>
          <header style={{ display:'flex', alignItems:'center', gap:8, padding:8 }}>
            <div style={{ width:32, height:32, background:'#eee', borderRadius:'50%' }}></div>
            <b>@{p.author?.username || 'user'}</b>
          </header>
          <img src={API + p.imageUrl} alt="" style={{ width:'100%', display:'block', maxHeight:480, objectFit:'cover' }} />
          <div style={{ padding:8 }}>
            <button onClick={()=>like(p._id)}>♥ Like ({p.likes?.length || 0})</button>
            {p.caption && <p style={{ marginTop:8 }}>{p.caption}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}