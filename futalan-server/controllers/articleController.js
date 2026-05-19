import Article from '../models/Article.js';

const initialArticles = [
  {
    name: 'react-props',
    title: 'Understanding React Props',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    content: ['Props allow components to receive dynamic data.'],
  },
  {
    name: 'functional-components',
    title: 'Functional Components',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    content: ['Functions that return JSX.'],
  },
  {
    name: 'lifecycle',
    title: 'Component Lifecycle',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    content: ['Lifecycle stages in React.'],
  },
  {
    name: 'router',
    title: 'React Router Basics',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    content: ['Navigation without reload.'],
  },
  {
    name: 'state',
    title: 'Managing State',
    image:
      'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1200&q=80',
    content: ['State updates UI dynamically.'],
  },
  {
    name: 'hooks',
    title: 'React Hooks',
    image:
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
    content: ['Hooks simplify logic.'],
  },
  {
    name: 'tailwind',
    title: 'Tailwind CSS',
    image:
      'https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=1200&q=80',
    content: ['Utility-first styling.'],
  },
  {
    name: 'api',
    title: 'Fetching APIs',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    content: ['Get data from servers.'],
  },
  {
    name: 'performance',
    title: 'Performance Optimization',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    content: ['Make apps faster.'],
  },
  {
    name: 'deployment',
    title: 'Deployment',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    content: ['Publish your app online.'],
  },
];

const seedArticlesIfEmpty = async () => {
  const count = await Article.countDocuments();

  if (count === 0) {
    await Article.insertMany(initialArticles);
  }
};

export const getArticles = async (req, res) => {
  await seedArticlesIfEmpty();
  const articles = await Article.find().sort({ createdAt: -1 });
  return res.json(articles.map((article) => article.toJSON()));
};

export const createArticle = async (req, res) => {
  try {
    const existingArticle = await Article.findOne({ name: req.body.name });

    if (existingArticle) {
      return res.status(409).json({ message: 'Article slug already exists.' });
    }

    const article = await Article.create(req.body);
    return res.status(201).json(article.toJSON());
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findOne({ name: req.params.name });

    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    if (req.body.name && req.body.name !== req.params.name) {
      const duplicateArticle = await Article.findOne({ name: req.body.name });

      if (duplicateArticle) {
        return res.status(409).json({ message: 'Article slug already exists.' });
      }
    }

    Object.assign(article, req.body);
    const updatedArticle = await article.save();
    return res.json(updatedArticle.toJSON());
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const deleteArticle = async (req, res) => {
  const article = await Article.findOneAndDelete({ name: req.params.name });

  if (!article) {
    return res.status(404).json({ message: 'Article not found.' });
  }

  return res.json({ message: 'Article deleted.' });
};
