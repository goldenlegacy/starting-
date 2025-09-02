import React, { useState } from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:4000';

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // or 'register'
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const url = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body = mode === 'login' ? { email, password } : { email, username, password };
      const res = await fetch(API + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      onLogin(data.token);
    } catch (e) { setError(e.message); }
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:8, border:'1px solid #ddd', borderRadius:12, padding:16, marginBottom:16 }}>
      <b>{mode === 'login' ? 'Login' : 'Create account'}</b>
      {mode === 'register' && <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required />}
      <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
      <small style={{ cursor:'pointer', color:'#06f' }} onClick={()=>setMode(mode==='login'?'register':'login')}>
        {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
      </small>
      {error && <small style={{ color:'crimson' }}>{error}</small>}
    </form>
  );
}