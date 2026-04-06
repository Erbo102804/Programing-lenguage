import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo } from '../store/todoSlice';
import { useNavigate } from 'react-router-dom';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  function toggleComplete() {
    dispatch(updateTodo({ id: todo.id, completed: !todo.completed }));
  }

  function handleSave() {
    if (!title.trim()) return;
    dispatch(updateTodo({ id: todo.id, title, description }));
    setEditing(false);
  }

  function handleDelete() {
    if (window.confirm(`Удалить задачу "${todo.title}"?`)) {
      dispatch(deleteTodo(todo.id));
    }
  }

  return (
    <div style={{ ...styles.card, opacity: todo.completed ? 0.6 : 1 }}>
      {editing ? (
        <>
          <input
            style={styles.input}
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input
            style={styles.input}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Описание"
          />
          <div style={styles.actions}>
            <button style={styles.btnSave} onClick={handleSave}>Сохранить</button>
            <button style={styles.btnCancel} onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </>
      ) : (
        <>
          <div style={styles.titleRow}>
            <input type="checkbox" checked={todo.completed} onChange={toggleComplete} />
            <span
              style={{ ...styles.title, textDecoration: todo.completed ? 'line-through' : 'none' }}
              onClick={() => navigate(`/todos/${todo.id}`)}
              title="Открыть детально"
            >
              {todo.title}
            </span>
          </div>
          {todo.description && <p style={styles.desc}>{todo.description}</p>}
          <div style={styles.actions}>
            <button style={styles.btnEdit} onClick={() => setEditing(true)}>Изменить</button>
            <button style={styles.btnDel} onClick={handleDelete}>Удалить</button>
            <button style={styles.btnDetail} onClick={() => navigate(`/todos/${todo.id}`)}>Детально →</button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  card: { border: '1px solid #e2e8f0', borderRadius: 8, padding: 14, marginBottom: 10, background: '#fff' },
  titleRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 },
  title: { fontWeight: 600, cursor: 'pointer', color: '#1e293b' },
  desc: { margin: '4px 0 8px', color: '#64748b', fontSize: 13 },
  input: { display: 'block', width: '100%', marginBottom: 6, padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1', boxSizing: 'border-box' },
  actions: { display: 'flex', gap: 8, marginTop: 8 },
  btnEdit: { padding: '4px 12px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  btnDel: { padding: '4px 12px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  btnSave: { padding: '4px 12px', background: '#22c55e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  btnCancel: { padding: '4px 12px', background: '#94a3b8', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  btnDetail: { padding: '4px 12px', background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
};
