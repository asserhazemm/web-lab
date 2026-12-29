import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const empty = { title: '', description: '', instructor: '', price: '', category: '' };

export default function App() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  async function request(path, options) {
    const res = await fetch(API + path, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  }

  const load = () => request('/courses').then(setCourses).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault();
    try {
      await request('/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setForm(empty);
      setError('');
      load();
    } catch (err) { setError(err.message); }
  }

  async function remove(id) {
    try { await request(`/courses/${id}`, { method: 'DELETE' }); load(); }
    catch (err) { setError(err.message); }
  }

  return (
    <main style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Courses</h1>
      <form onSubmit={add} style={{ display: 'grid', gap: 8 }}>
        {Object.keys(empty).map((key) => (
          <input key={key} placeholder={key} required
            type={key === 'price' ? 'number' : 'text'} min="0" step="any"
            value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <button>Add course</button>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <ul>
        {courses.map((c) => (
          <li key={c._id}>
            {c.title} ({c.instructor}, ${c.price}) <button onClick={() => remove(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
