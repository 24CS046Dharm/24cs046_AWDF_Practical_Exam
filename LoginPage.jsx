import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const { login, token, role } = useAuth();
  const navigate = useNavigate();
  if (token) { navigate(role === 'doctor' ? '/doctor' : '/my-appointments'); }
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError('');
    try {
      if (mode === 'register') await api.post('/auth/register', form);
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      login(data); navigate(data.user.role === 'doctor' ? '/doctor' : '/book');
    } catch (err) { setError(err.response?.data?.message || 'Unable to sign in. Please try again.'); }
  };
  return <section className="auth-card"><h1>{mode === 'login' ? 'Welcome to MediSlot' : 'Create patient account'}</h1>
    <form onSubmit={submit}>
      {mode === 'register' && <><label>Name<input name="name" value={form.name} onChange={change} required /></label><label>Phone<input name="phone" value={form.phone} onChange={change} pattern="[0-9]{10}" required /></label></>}
      <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="6" /></label>
      {error && <p className="error">{error}</p>}<button className="primary">{mode === 'login' ? 'Login' : 'Register and login'}</button>
    </form>
    <button className="text-button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'New patient? Register' : 'Already registered? Login'}</button>
  </section>;
}
