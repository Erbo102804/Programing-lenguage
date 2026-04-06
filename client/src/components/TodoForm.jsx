import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTodo } from '../store/todoSlice';

export default function TodoForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Название задачи обязательно.');
      return;
    }
    setError('');
    dispatch(createTodo({ title, description }));
    setTitle('');
    setDescription('');
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={{ margin: '0 0 12px' }}>Новая задача</h3>

      {error && <p style={styles.error}>{error}</p>}

      <input
        style={styles.input}
        placeholder="Название *"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        style={styles.input}
        placeholder="Описание (необязательно)"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button type="submit" style={styles.btn}>Добавить</button>
    </form>
  );
}

const styles = {
  form: { background: '#f0f4ff', padding: 16, borderRadius: 8, marginBottom: 24 },
  input: { display: 'block', width: '100%', marginBottom: 8, padding: '8px 10px', borderRadius: 4, border: '1px solid #ccc', boxSizing: 'border-box' },
  btn: { padding: '8px 20px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', margin: '0 0 8px', fontSize: 13 },
};
