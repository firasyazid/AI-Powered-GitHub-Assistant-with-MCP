
import express from 'express';
import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

// Register user
router.post('/register', async (req, res) => {
  const { owner, password, githubToken } = req.body;
  try {
    if (!owner || !password || !githubToken) {
      return res.status(400).json({ success: false, error: 'All fields are required.' });
    }
    const existingUser = await User.findOne({ owner });
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Owner already exists.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ owner, password: hashedPassword, githubToken });
    await user.save();
    res.json({ success: true, user: { owner: user.owner } });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Login (returns JWT)
router.post('/login', async (req, res) => {
  const { owner, password } = req.body;
  try {
    if (!owner || !password) {
      return res.status(400).json({ success: false, error: 'All fields are required.' });
    }
    const user = await User.findOne({ owner });
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    const token = jwt.sign({ owner: user.owner }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token, user: { owner: user.owner, githubToken: user.githubToken } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;
