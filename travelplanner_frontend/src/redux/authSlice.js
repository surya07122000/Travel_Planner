// src/redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../services/authService';

const userFromStorage = (() => {
  try { return JSON.parse(localStorage.getItem('user')); } catch (e) { return null; }
})();

export const signin = createAsyncThunk('auth/signin', async (creds, thunkAPI) => {
  const data = await authService.signin(creds);
  return data;
});

export const signup = createAsyncThunk('auth/signup', async (payload, thunkAPI) => {
  const data = await authService.signup(payload);
  return data;
});

const slice = createSlice({
  name: 'auth',
  initialState: {
    user: userFromStorage,
    token: localStorage.getItem('jwt') || null,
    status: 'idle',
    error: null
  },
  reducers: {
    logout(state) {
      localStorage.removeItem('jwt');
      localStorage.removeItem('user');
      state.user = null;
      state.token = null;
      state.status = 'idle';
    }
  },
  extraReducers: (builder) => {
    builder
      // ----- SIGNIN -----
      .addCase(signin.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })

      .addCase(signin.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = {
          username: action.payload.username,
          userId: action.payload.userId,
          roles: action.payload.roles
        };
        state.token = action.payload.token;
      })

      .addCase(signin.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // ----- SIGNUP -----
      .addCase(signup.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })

      .addCase(signup.fulfilled, (state, action) => {
        state.status = 'succeeded';

        // Backend returns the same JwtResponse after signup
        state.user = {
          username: action.payload.username,
          userId: action.payload.userId,
          roles: action.payload.roles
        };
        state.token = action.payload.token;
      })

      .addCase(signup.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
