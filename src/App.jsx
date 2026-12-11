import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [health, setHealth] = useState('đang kiểm tra...');

  const load = () => fetch(`${API_URL}/api/notes`).then((r) => r.json()).then(setNotes).catch(() => setNotes([]));

  useEffect(() => {
    fetch(`${API_URL}/api/health`).then((r) => r.json())
      .then((d) => setHealth(d.db ? `kết nối CSDL tốt (${d.version})` : 'lỗi CSDL'))
      .catch(() => setHealth('không gọi được backend'));
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await fetch(`${API_URL}/api/notes`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: text }) });
    setText('');
    load();
  };

  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 560, margin: '40px auto' }}>
      <h1>Vibe Sample Notes v5</h1>
      <p>Backend: {health}</p>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ghi chú mới" />
        <button type="submit">Thêm</button>
      </form>
      <ul>{notes.map((n) => <li key={n.id}>{n.content}</li>)}</ul>
    </main>
  );
}
