import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import {
  fetchTodoById,
  deleteTodo,
  updateTodo,
  clearDetail,
  selectTodoDetail,
  selectDetailLoading,
  selectTodosError,
} from '../store/todoSlice';

export default function TodoDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // useSelector — читаем конкретную задачу и состояния
  const todo    = useSelector(selectTodoDetail);
  const loading = useSelector(selectDetailLoading);
  const error   = useSelector(selectTodosError);

  useEffect(() => {
    dispatch(fetchTodoById(Number(id)));
    return () => dispatch(clearDetail());   // чистим при уходе со страницы
  }, [id, dispatch]);

  function handleToggle() {
    dispatch(updateTodo({ id: todo.id, completed: !todo.completed }));
  }

  function handleDelete() {
    if (window.confirm(`Удалить задачу "${todo.title}"?`)) {
      dispatch(deleteTodo(todo.id));
      navigate('/todos');
    }
  }

  if (loading) return <p style={styles.info}>Загрузка...</p>;
  if (error)   return <p style={styles.error}>{error}</p>;
  if (!todo)   return null;

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => navigate('/todos')}>← Назад</button>

      <div style={styles.card}>
        <div style={styles.badge(todo.completed)}>
          {todo.completed ? 'Выполнено' : 'В процессе'}
        </div>

        <h2 style={{ margin: '12px 0 8px', color: '#1e293b' }}>{todo.title}</h2>

        {todo.description && <p style={styles.desc}>{todo.description}</p>}

        <div style={styles.meta}>
          <span>ID: <b>{todo.id}</b></span>
          <span>Создано: <b>{new Date(todo.createdAt).toLocaleString('ru')}</b></span>
          <span>Обновлено: <b>{new Date(todo.updatedAt).toLocaleString('ru')}</b></span>
        </div>

        <div style={styles.actions}>
          <button style={styles.btnToggle} onClick={handleToggle}>
            {todo.completed ? 'Отметить незавершённой' : 'Отметить выполненной'}
          </button>
          <button style={styles.btnDel} onClick={handleDelete}>Удалить задачу</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: 540, margin: '0 auto', padding: 24, fontFamily: 'sans-serif' },
  back: { background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontSize: 14, padding: 0, marginBottom: 16 },
  card: { border: '1px solid #e2e8f0', borderRadius: 12, padding: 24, background: '#fff' },
  badge: (done) => ({
    display: 'inline-block', padding: '4px 12px', borderRadius: 999,
    background: done ? '#dcfce7' : '#fef3c7',
    color: done ? '#15803d' : '#92400e',
    fontSize: 12, fontWeight: 600,
  }),
  desc: { color: '#475569', marginBottom: 16 },
  meta: { display: 'flex', flexDirection: 'column', gap: 4, color: '#94a3b8', fontSize: 13, marginBottom: 20 },
  actions: { display: 'flex', gap: 12 },
  btnToggle: { padding: '8px 18px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' },
  btnDel: { padding: '8px 18px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' },
  info: { textAlign: 'center', color: '#94a3b8' },
  error: { color: 'red', padding: 12, background: '#fff0f0', borderRadius: 6 },
};
