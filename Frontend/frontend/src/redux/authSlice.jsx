import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    accessToken: localStorage.getItem('accessToken') || null,
    refreshToken: localStorage.getItem('refreshToken') || null,
    isAdmin: localStorage.getItem('isAdmin') === 'true' || false,
  },
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken, refreshToken, isAdmin } = action.payload;

      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.isAdmin = isAdmin || false;

      // stoeing in the local storage
      console.log("credentials",user,accessToken)
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('isAdmin', String(isAdmin || false));
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAdmin = false;

      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('isAdmin');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
