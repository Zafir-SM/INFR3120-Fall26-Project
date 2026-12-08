// Loads environment variables from env.env, connects to MongoDB Atlas, and handles auth + CRUD routes.

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'env.env') }); // Reads connection string from env.env

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');
const Report = require('./models/Report');

const app = express();
app.use(cors()); // Allows the separate Angular frontend to send requests
app.use(express.json());

// Connect to MongoDB Atlas using MONGO_URI
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB error:', err));

// REGISTER: Save new user account to MongoDB
app.post('/register', async (req, res) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) return res.status(400).json({ message: 'Email already registered.' });

  const user = await User.create(req.body);
  res.json(user);
});

// LOGIN: Verify email and password in MongoDB
app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email, password: req.body.password });
  if (!user) return res.status(401).json({ message: 'Invalid email or password.' });

  res.json(user);
});

// READ ALL REPORTS
app.get('/reports', async (req, res) => {
  const reports = await Report.find().sort({ _id: -1 });
  res.json(reports);
});

// READ ONE REPORT (used by Edit page)
app.get('/reports/:id', async (req, res) => {
  const report = await Report.findById(req.params.id);
  res.json(report);
});

// CREATE REPORT
app.post('/reports', async (req, res) => {
  const created = await Report.create(req.body);
  res.json(created);
});

// UPDATE REPORT (Protected: requires loggedIn flag)
app.put('/reports/:id', async (req, res) => {
  if (!req.body.loggedIn) return res.status(401).json({ message: 'Login required.' });
  const updated = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE REPORT (Protected: requires loggedIn query flag)
app.delete('/reports/:id', async (req, res) => {
  if (req.query.loggedIn !== 'true') return res.status(401).json({ message: 'Login required.' });
  await Report.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));