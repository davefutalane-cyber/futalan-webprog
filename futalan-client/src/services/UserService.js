import axios from 'axios';
import { API_BASE_URL, AUTH_STORAGE_KEY } from '../constants';

const api = axios.create({
  baseURL: `${API_BASE_URL}/users`,
});

const normalizeUser = (user) => ({
  ...user,
  id: user.id || user._id,
  age: String(user.age ?? ''),
  password: user.password || 'password123',
});

const getApiErrorMessage = (error) => {
  if (error.response) {
    return error.response.data?.message || 'Request failed.';
  }

  return 'Cannot connect to the server. Please start the backend so data can be saved in MongoDB.';
};

const request = async (apiCall) => {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const createUser = (user) =>
  request(() => api.post('/register', user)).then((data) =>
    normalizeUser(data.user || data)
  );

export const getUsers = () =>
  request(() => api.get('/')).then((users) => users.map(normalizeUser));

export const updateUser = (id, user) =>
  request(() => api.put(`/${id}`, user)).then(normalizeUser);

export const loginUser = ({ email, password }) =>
  request(() => api.post('/login', { email, password })).then((data) => {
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
