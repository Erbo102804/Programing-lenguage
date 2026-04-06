import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTodos,
  selectAllTodos,
  selectTodosLoading,
  selectTodosError,
} from '../store/todoSlice';
import { selectUser, logout } from '../store/authSlice';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

export default function TodoListPage() {
  const dispatch = useDispatch();

  // useSelector — читаем состояние из Redux store
  const todos   = useSelector(selectAllTodos);
  const loading = useSelector(selectTodosLoading);
  const error   = useSelector(selectTodosError);
  const user    = useSelector(selectUser);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const done    = todos.filter(t => t.completed).length;
  const pending = todos.length - done;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2 style={{ margin: 0 }}>Todo список</h2>
        <div style={styles.userBar}>
          {user && <span style={styles.username}>{user.username}</span>}
          <button style={styles.btnLogout} onClick={() => dispatch(logout())}>Выйти</button>
        </div>
      </header>

      <div style={styles.stats}>
        <span>Всего: <b>{todos.length}</b></span>
        <span>Выполнено: <b>{done}</b></span>
        <span>Осталось: <b>{pending}</b></span>
      </div>

      <TodoForm />

      {loading && <p style={styles.info}>Загрузка...</p>}
      {error   && <p style={styles.error}>{error}</p>}

      {!loading && todos.length === 0 && (
        <p style={styles.info}>Задач пока нет. Добавьте первую!</p>
      )}

      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

const styles = {
  page: { maxWidth: 640, margin: '0 auto', padding: 24, fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  userBar: { display: 'flex', alignItems: 'center', gap: 12 },
  username: { color: '#475569', fontSize: 14 },
  btnLogout: { padding: '6px 14px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 4, cursor: 'pointer', fontSize: 13 },
  stats: { display: 'flex', gap: 20, marginBottom: 16, color: '#64748b', fontSize: 14 },
  info: { color: '#94a3b8', textAlign: 'center' },
  error: { color: 'red', background: '#fff0f0', padding: 8, borderRadius: 4 },
};
