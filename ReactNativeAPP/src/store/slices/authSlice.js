import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../services/api';

export const login = createAsyncThunk(
  'auth/login',
  async ({ user, password, rememberMe }, { rejectWithValue }) => {
    try {
      const data = await api.post('/webhook/crm/login', {
        user,
        password,
      });

      if (!data.success) {
        return rejectWithValue(data.message);
      }

      if (rememberMe) {
        await AsyncStorage.setItem(
          '@remember_me',
          JSON.stringify({ user, password })
        );
      } else {
        await AsyncStorage.removeItem('@remember_me');
      }

      await AsyncStorage.setItem('@token', data.token);
      await AsyncStorage.setItem('@user', JSON.stringify(data.user));

      return data;
    } catch (err) {
      return rejectWithValue(err.message || 'Erro ao fazer login');
    }
  }
);

export const logoutAsync = createAsyncThunk(
  'auth/logoutAsync',
  async () => {
    await AsyncStorage.multiRemove(['@token', '@remember_me']);
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      AsyncStorage.multiRemove(['@token', '@remember_me']);
    },
    restoreSession(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;
