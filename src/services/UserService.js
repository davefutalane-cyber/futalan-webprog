import axios from 'axios';
import initialUsers from '../assets/user.json';
import { API_BASE_URL, AUTH_STORAGE_KEY, USERS_STORAGE_KEY } from '../constants';

const api = axios.create({
  baseURL: `${API_BASE_URL}/users`,
});

const normalizeUser = (user) => ({
  ...user,
  id: user.id || user._id,
  age: String(user.age ?? ''),
  password: user.password || 'password123',
});

const getStoredUsers = () => {
  const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);

  if (!storedUsers) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  }

  return JSON.parse(storedUsers);
};

const saveStoredUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  return users;
};

const withLocalFallback = async (apiCall, fallback) => {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.message || 'Request failed.');
    }

    return fallback();
  }
};

export const getUsers = () =>
  withLocalFallback(
    () => api.get('/'),
    () => getStoredUsers()
  ).then((users) => users.map(normalizeUser));

export const createUser = (user) =>
  withLocalFallback(
    () => api.post('/register', user),
    () => {
      const users = getStoredUsers();
      const emailTaken = users.some(
        (item) => item.email.toLowerCase() === user.email.toLowerCase()
      );
      const usernameTaken = users.some(
        (item) => item.username.toLowerCase() === user.username.toLowerCase()
      );

      if (emailTaken || usernameTaken) {
        throw new Error('Email or username already exists.');
      }

      const nextUser = {
        ...user,
        id: users.length ? Math.max(...users.map((item) => Number(item.id))) + 1 : 1,
      };

      saveStoredUsers([...users, nextUser]);
      return { user: nextUser };
    }
  ).then((data) => normalizeUser(data.user || data));

export const updateUser = (id, user) =>
  withLocalFallback(
    () => api.put(`/${id}`, user),
    () => {
      const users = getStoredUsers();
      const updatedUsers = users.map((item) =>
        String(item.id) === String(id) ? { ...user, id } : item
      );
      saveStoredUsers(updatedUsers);
      return { ...user, id };
    }
  ).then(normalizeUser);

export const loginUser = ({ email, password }) =>
  withLocalFallback(
    () => api.post('/login', { email, password }),
    () => {
      const user = getStoredUsers().find(
        (item) => item.email.toLowerCase() === email.toLowerCase()
      );

      if (!user || user.password !== password) {
        throw new Error('Invalid email or password.');
      }

      if (user.role === 'Viewer') {
        throw new Error('Viewers are not allowed to log in.');
      }

      if (user.status !== 'Active') {
        throw new Error('Inactive users cannot log in.');
      }

      return { user, token: 'local-demo-token' };
    }
  ).then((data) => {
    const session = { user: normalizeUser(data.user), token: data.token };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    return session;
  });

export const getCurrentSession = () => {
  const session = localStorage.getItem(AUTH_STORAGE_KEY);
  return session ? JSON.parse(session) : null;
};

export const logoutUser = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};
