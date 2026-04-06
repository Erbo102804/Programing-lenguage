import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser, selectAuthLoading, selectAuthError, clearAuthError } from '../store/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const loading = useSelector(selectAuthLoading);
  const error   = useSelector(selectAuthError);

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ login: '', username: '', email: '', password: '' });

  function handleChange(e) {
    dispatch(clearAuthError());
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (mode === 'login') {
      dispatch(loginUser({ login: form.login, password: form.password }));
    } else {
      dispatch(registerUser({ username: form.username, email: form.email, password: form.password }));
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={{ margin: '0 0 20px', textAlign: 'center' }}>
          {mode === 'login' ? 'Вход' : 'Регистрация'}
        </h2>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <input style={styles.input} name="username" placeholder="Имя пользователя" value={form.username} onChange={handleChange} />
              <input style={styles.input} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
            </>
          )}
          {mode === 'login' && (
            <input style={styles.input} name="login" placeholder="Username или Email" value={form.login} onChange={handleChange} />
          )}
          <input style={styles.input} name="password" type="password" placeholder="Пароль" value={form.password} onChange={handleChange} />

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Загрузка...' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p style={styles.toggle}>
          {mode === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
          <button style={styles.link} onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); dispatch(clearAuthError()); }}>
            {mode === 'login' ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', fontFamily: 'sans-serif' },
  card: { background: '#fff', padding: 32, borderRadius: 12, boxShadow: '0 4px 24px #0001', width: 340 },
  input: { display: 'block', width: '100%', marginBottom: 12, padding: '10px 12px', borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: 14 },
  btn: { width: '100%', padding: '10px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600, fontSize: 14 },
  error: { color: '#dc2626', background: '#fef2f2', padding: '8px 12px', borderRadius: 6, marginBottom: 12, fontSize: 13 },
  toggle: { textAlign: 'center', marginTop: 16, color: '#64748b', fontSize: 13 },
  link: { background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontSize: 13, padding: 0 },
};
