import React, { useState } from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function CreatePost({ token }) {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('caption', caption);
    if (image) fd.append('image', image);
    const res = await fetch(API + '/api/posts', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: fd });
    if (res.ok) { setMsg('Posted!'); setCaption(''); setImage(null); } else { setMsg('Failed'); }
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:8, border:'1px solid #ddd', borderRadius:12, padding:16, marginBottom:16 }}>
      <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} required />
      <input placeholder="Caption" value={caption} onChange={e=>setCaption(e.target.value)} />
      <button type="submit">Share</button>
      {msg && <small>{msg}</small>}
    </form>
  );
}