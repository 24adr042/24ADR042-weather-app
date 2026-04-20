const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/weatherapp')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Error:', err));

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);
const SECRET = 'weather123secret';

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: '⚠️ Email already exists!' });
    const hashed = await bcrypt.hash(password, 10);
    await new User({ name, email, password: hashed }).save();
    res.json({ message: '✅ Registration successful! Please login.' });
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: '❌ User not found!' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: '❌ Wrong password!' });
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, SECRET, { expiresIn: '7d' });
    res.json({ token, name: user.name, email: user.email });
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
});

app.listen(5000, () => console.log('🚀 Backend: http://localhost:5000'));