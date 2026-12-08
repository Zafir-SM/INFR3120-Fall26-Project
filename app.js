// Express + EJS application for FindIt connected to MongoDB Atlas
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'env.env') });

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');

const User = require('./models/User');
const Report = require('./models/Report');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'findit-dev-secret',
    resave: false,
    saveUninitialized: false
  })
);

// Make current user available in all EJS templates
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Middleware to block Add/Edit/Delete if not logged in
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('Missing MONGO_URI in env.env or Render Environment Variables');
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas (findit)'))
  .catch((err) => console.error('MongoDB error:', err));

// Home page (public)
app.get('/', (req, res) => {
  res.render('home');
});

// Login page & handler (public)
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password
  });
  if (!user) {
    return res.render('login', { error: 'Invalid email or password.' });
  }
  req.session.user = { id: user._id, name: user.name, email: user.email };
  res.redirect('/dashboard');
});

// Register page & handler (public)
app.get('/register', (req, res) => {
  res.render('register', { error: null });
});

app.post('/register', async (req, res) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) {
    return res.render('register', { error: 'Email is already registered.' });
  }
  await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  });
  res.redirect('/login');
});

// Logout handler
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// Dashboard: anyone can view reports; Edit/Delete/Add require login
app.get('/dashboard', async (req, res) => {
  const reports = await Report.find().sort({ _id: -1 });
  res.render('dashboard', { reports });
});

// Add report (protected)
app.get('/report', requireLogin, (req, res) => {
  res.render('report');
});

app.post('/report', requireLogin, async (req, res) => {
  await Report.create({
    itemName: req.body.itemName,
    status: req.body.status,
    location: req.body.location,
    date: req.body.date,
    description: req.body.description
  });
  res.redirect('/dashboard');
});

// Edit report (protected)
app.get('/edit/:id', requireLogin, async (req, res) => {
  const item = await Report.findById(req.params.id);
  if (!item) return res.redirect('/dashboard');
  res.render('edit', { item });
});

app.post('/edit/:id', requireLogin, async (req, res) => {
  await Report.findByIdAndUpdate(req.params.id, {
    itemName: req.body.itemName,
    status: req.body.status,
    location: req.body.location,
    date: req.body.date,
    description: req.body.description
  });
  res.redirect('/dashboard');
});

// Delete report (protected)
app.post('/delete/:id', requireLogin, async (req, res) => {
  await Report.findByIdAndDelete(req.params.id);
  res.redirect('/dashboard');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`FindIt running on port ${PORT}`));