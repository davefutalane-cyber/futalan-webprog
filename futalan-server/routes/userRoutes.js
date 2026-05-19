import express from 'express';
import {
  deleteUser,
  getUsers,
  loginUser,
  registerUser,
  updateUser,
} from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/', getUsers);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
