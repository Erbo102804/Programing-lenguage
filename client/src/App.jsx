import { useSelector } from 'react-redux';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { selectToken } from './store/authSlice';
import LoginPage from './pages/LoginPage';
import TodoListPage from './pages/TodoListPage';
import TodoDetailPage from './pages/TodoDetailPage';

function PrivateRoute({ children }) {
  const token = useSelector(selectToken);
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/todos"
          element={<PrivateRoute><TodoListPage /></PrivateRoute>}
        />
        <Route
          path="/todos/:id"
          element={<PrivateRoute><TodoDetailPage /></PrivateRoute>}
        />
        <Route path="*" element={<Navigate to="/todos" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
