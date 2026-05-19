import express from 'express';
import {
  createArticle,
  deleteArticle,
  getArticles,
  updateArticle,
} from '../controllers/articleController.js';

const router = express.Router();

router.get('/', getArticles);
router.post('/', createArticle);
router.put('/:name', updateArticle);
router.delete('/:name', deleteArticle);

export default router;
