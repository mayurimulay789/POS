const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../model/User');

// Register (useful to create admin via Postman)
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role: role || 'admin' });

    res.status(201).json({ message: 'User created', user: { id: user._id, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
});

// Login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing email or password' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
});

// Dev-only: delete user by email (useful for testing)
// Allowed only when NODE_ENV !== 'production'
router.delete('/dev/delete-user', async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({ message: 'Not allowed in production' });
    }

    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Missing email' });

    const deleted = await User.findOneAndDelete({ email });
    if (!deleted) return res.status(404).json({ message: 'User not found' });

    return res.json({ message: 'User deleted', user: { email: deleted.email, id: deleted._id } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
