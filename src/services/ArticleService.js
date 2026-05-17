import initialArticles from '../assets/article-content';

const ARTICLES_STORAGE_KEY = 'futalan-articles';

export const getArticles = () => {
  const storedArticles = localStorage.getItem(ARTICLES_STORAGE_KEY);

  if (!storedArticles) {
    localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(initialArticles));
    return initialArticles;
  }

  return JSON.parse(storedArticles);
};

export const saveArticles = (articles) => {
  localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
  return articles;
};
