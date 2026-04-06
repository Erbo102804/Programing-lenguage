import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const BASE = '/todos';

// Утилита: заголовок с JWT из localStorage
const authHeader = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
});

// ─── Async Thunks ───────────────────────────────────────────────────────────

/** READ — получить все задачи */
export const fetchTodos = createAsyncThunk('todos/fetchAll', async (_, { rejectWithValue }) => {
  const res = await fetch(BASE, { headers: authHeader() });
  const data = await res.json();
  if (!res.ok) return rejectWithValue(data.error || 'Ошибка загрузки');
  return data.todos;
});

/** READ (detail) — получить задачу по id */
export const fetchTodoById = createAsyncThunk('todos/fetchById', async (id, { rejectWithValue }) => {
  const res = await fetch(`${BASE}/${id}`, { headers: authHeader() });
  const data = await res.json();
  if (!res.ok) return rejectWithValue(data.error || 'Задача не найдена');
  return data.todo;
});

/** CREATE — создать задачу */
export const createTodo = createAsyncThunk('todos/create', async (payload, { rejectWithValue }) => {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) return rejectWithValue(data.error || 'Ошибка создания');
  return data.todo;
});

/** UPDATE — обновить задачу */
export const updateTodo = createAsyncThunk('todos/update', async ({ id, ...fields }, { rejectWithValue }) => {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: authHeader(),
    body: JSON.stringify(fields),
  });
  const data = await res.json();
  if (!res.ok) return rejectWithValue(data.error || 'Ошибка обновления');
  return data.todo;
});

/** DELETE — удалить задачу */
export const deleteTodo = createAsyncThunk('todos/delete', async (id, { rejectWithValue }) => {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'DELETE',
    headers: authHeader(),
  });
  const data = await res.json();
  if (!res.ok) return rejectWithValue(data.error || 'Ошибка удаления');
  return id;
});

// ─── Slice ───────────────────────────────────────────────────────────────────

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],         // массив всех задач
    detail: null,      // одна задача для детального просмотра
    loading: false,
    detailLoading: false,
    error: null,
  },
  reducers: {
    clearDetail(state) {
      state.detail = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // fetchTodos
    builder
      .addCase(fetchTodos.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTodos.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchTodos.rejected, (state, action) => { state.loading = false; state.error = action.payload; });

    // fetchTodoById
    builder
      .addCase(fetchTodoById.pending, (state) => { state.detailLoading = true; state.error = null; })
      .addCase(fetchTodoById.fulfilled, (state, action) => { state.detailLoading = false; state.detail = action.payload; })
      .addCase(fetchTodoById.rejected, (state, action) => { state.detailLoading = false; state.error = action.payload; });

    // createTodo
    builder
      .addCase(createTodo.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(createTodo.rejected, (state, action) => { state.error = action.payload; });

    // updateTodo
    builder
      .addCase(updateTodo.fulfilled, (state, action) => {
        const idx = state.items.findIndex(t => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.detail?.id === action.payload.id) state.detail = action.payload;
      })
      .addCase(updateTodo.rejected, (state, action) => { state.error = action.payload; });

    // deleteTodo
    builder
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload);
        if (state.detail?.id === action.payload) state.detail = null;
      })
      .addCase(deleteTodo.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearDetail, clearError } = todoSlice.actions;

// ─── Selectors (используются через useSelector) ──────────────────────────────
export const selectAllTodos     = (state) => state.todos.items;
export const selectTodoDetail   = (state) => state.todos.detail;
export const selectTodosLoading = (state) => state.todos.loading;
export const selectDetailLoading = (state) => state.todos.detailLoading;
export const selectTodosError   = (state) => state.todos.error;
export const selectTodoById     = (id) => (state) => state.todos.items.find(t => t.id === id);

export default todoSlice.reducer;
