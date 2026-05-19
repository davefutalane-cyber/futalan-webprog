import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

export const registerUser = async (req, res) => {
  try {
    const existingUser = await User.findOne({
      $or: [{ email: req.body.email }, { username: req.body.username }],
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Email or username already exists.' });
    }

    const user = await User.create(req.body);
    return res.status(201).json({ user: user.toJSON(), token: createToken(user) });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  if (user.role === 'Viewer') {
    return res.status(403).json({ message: 'Viewers are not allowed to log in.' });
  }

  if (user.status !== 'Active') {
    return res.status(403).json({ message: 'Inactive users cannot log in.' });
  }

  return res.json({ user: user.toJSON(), token: createToken(user) });
};

export const getUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  return res.json(users.map((user) => user.toJSON()));
};

export const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  Object.assign(user, req.body);
  const updatedUser = await user.save();
  return res.json(updatedUser.toJSON());
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  return res.json({ message: 'User deleted.' });
};
