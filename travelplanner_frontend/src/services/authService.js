// src/services/authService.js
import api from './api';

const signin = async (credentials) => {
  const { data } = await api.post('/api/auth/signin', credentials);

  // backend returns { token, username, userId, roles }
  if (data && data.token) {
    localStorage.setItem('jwt', data.token);
    localStorage.setItem(
      'user',
      JSON.stringify({
        username: data.username,
        userId: data.userId,
        roles: data.roles
      })
    );
  }

  return data;
};



const signup = async (payload) => {
  const { data } = await api.post('/api/auth/signup', payload);
  return data;
};

const getUser = async () => {
  const { data } = await api.get('/api/auth/user');
  return data;
};

const signout = () => {
  localStorage.removeItem('jwt');
  localStorage.removeItem('user');

  // Optional – only if backend exposes a logout endpoint:
  // api.post('/api/auth/logout').catch(() => {});
};

const changePassword = async (oldPassword, newPassword) => {
  const { data } = await api.put(
    "/api/auth/change-password",
    null,
    {
      params: { oldPassword, newPassword }
    }
  );
  return data;
};

export default { signin, signup, getUser, signout, changePassword };
