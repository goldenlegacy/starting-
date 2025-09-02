import React, { useEffect, useState } from 'react';
import Feed from './Feed.jsx';
import Login from './Login.jsx';
import CreatePost from './CreatePost.jsx';
import Profile from './Profile.jsx';

const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('golden_token') || '');
  const [me, setMe] = useState(null);
  const [page, setPage] = useState('feed'); // 'feed' | 'create' | 'profile'

  useEffect(() => {
    if (!token) return setMe(null);
    fetch(API + '/api/auth/me', { headers: { Authorization: 'Bearer ' + token } })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setMe).catch(() => setMe(null));
  }, [token]);

  const logout = () => { localStorage.removeItem('golden_token'); setToken(''); };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 16, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 0' }}>
        <h1 style={{ margin:0 }}>Golden</h1>
        <nav style={{ display:'flex', gap:12 }}>
          <button onClick={() => setPage('feed')}>Feed</button>
          {token && <button onClick={() => setPage('create')}>New Post</button>}
          {me && <button onClick={() => setPage('profile')}>@{me.username}</button>}
        </nav>
        <div>
          {token ? <button onClick={logout}>Logout</button> : null}
        </div>
      </header>
      <main>
        {!token && !me ? <Login onLogin={(t)=>{localStorage.setItem('golden_token', t); setToken(t);}} /> : null}
        {page === 'feed' && <Feed token={token} />}
        {page === 'create' && token && <CreatePost token={token} />}
        {page === 'profile' && me && <Profile username={me.username} />}
      </main>
    </div>
  );
}