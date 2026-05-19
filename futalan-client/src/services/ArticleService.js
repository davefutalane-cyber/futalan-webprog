import axios from 'axios';
import initialArticles from '../assets/article-content';
import { API_BASE_URL } from '../constants';

const ARTICLES_STORAGE_KEY = 'futalan-articles';

const api = axios.create({
  baseURL: `${API_BASE_URL}/articles`,
});

const normalizeArticle = (article) => ({
  ...article,
  id: article.id || article._id || article.name,
  content: Array.isArray(article.content) ? article.content : [article.content],
});

const cacheArticles = (articles) => {
  localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
  return articles;
};

const getApiErrorMessage = (error) => {
  if (error.response) {
    return error.response.data?.message || 'Article request failed.';
  }

  return 'Cannot connect to the article API. Please start the backend server.';
};

const request = async (apiCall) => {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const getCachedArticles = () => {
  const storedArticles = localStorage.getItem(ARTICLES_STORAGE_KEY);

  if (!storedArticles) {
    return cacheArticles(initialArticles.map(normalizeArticle));
  }

  return JSON.parse(storedArticles).map(normalizeArticle);
};

export const getArticles = async () => {
  const articles = await request(() => api.get('/'));
  return cacheArticles(articles.map(normalizeArticle));
};

export const createArticle = (article) =>
  request(() => api.post('/', article)).then(normalizeArticle);

export const updateArticle = (name, article) =>
  request(() => api.put(`/${name}`, article)).then(normalizeArticle);

export const deleteArticle = (name) =>
  request(() => api.delete(`/${name}`));
