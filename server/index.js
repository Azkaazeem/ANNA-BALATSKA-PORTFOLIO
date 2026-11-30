require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Message = require('./models/Message');
const { PROJECTS } = require('./data/seedData');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/anna_portfolio';

app.use(cors());
app.use(express.json());

let dbConnected = false;
const memoryMessages = [];

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2500 });
    dbConnected = true;
    console.log('MongoDB connected:', MONGODB_URI);

    const count = await Project.countDocuments();
    if (count === 0) {
      await Project.insertMany(PROJECTS);
      console.log('Seeded initial portfolio projects into MongoDB.');
    }
  } catch (err) {
    dbConnected = false;
    console.warn('MongoDB not running locally; using in-memory fallback store.');
  }
}

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    stack: 'MERN',
    database: dbConnected ? 'mongodb' : 'in-memory-fallback'
  });
});

app.get('/api/projects', async (req, res) => {
  try {
    const { category } = req.query;
    let items;
    if (dbConnected) {
      const filter = category && category !== 'all' ? { category } : {};
      items = await Project.find(filter).lean();
    } else {
      items = category && category !== 'all'
        ? PROJECTS.filter((p) => p.category === category)
        : PROJECTS;
    }
    res.json({ ok: true, count: items.length, projects: items });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
    }
    if (dbConnected) {
      const saved = await Message.create({ name, email, message });
      return res.status(201).json({ ok: true, id: saved._id, storage: 'mongodb' });
    }
    const entry = { id: Date.now().toString(), name, email, message, createdAt: new Date().toISOString() };
    memoryMessages.push(entry);
    res.status(201).json({ ok: true, id: entry.id, storage: 'memory' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/chat', (req, res) => {
  const query = String(req.body?.query || '').toLowerCase();
  let reply =
    'Anna specializes in <strong>PyTorch, XGBoost, NLP, SQL, and AI Product Strategy</strong>. Click any project card to inspect details!';

  if (query.includes('hire') || query.includes('why') || query.includes('pitch')) {
    reply =
      'Anna combines <strong>Kaggle Notebooks Grandmaster (#29 globally)</strong> rigor with <strong>AI Product Management at StrataScratch</strong> and founder execution at <strong>MintQuery</strong>.';
  } else if (query.includes('mintquery') || query.includes('sql')) {
    reply =
      '<strong>MintQuery</strong> (mintquery.app) is Anna’s interactive SQL learning platform for mastering JOINs, GROUP BY, HAVING, and NULL edge cases.';
  } else if (query.includes('kaggle') || query.includes('rank')) {
    reply =
      'Anna is the <strong>1st woman from Ukraine</strong> to become a <strong>Kaggle Notebooks Grandmaster</strong>, peaking at <strong>#29 worldwide</strong>!';
  } else if (query.includes('project') || query.includes('ml')) {
    reply =
      'Top repos include <strong>Credit Card Fraud (0.994 ROC-AUC)</strong>, <strong>Brazil E-Commerce NLP</strong>, <strong>MNIST CNN (99.51%)</strong>, and <strong>7-Class Mental Health NLP</strong>.';
  }
  res.json({ ok: true, reply });
});

// Serve React production build when present
const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) res.status(404).send('Client build not found. Run npm run build in client/.');
  });
});

connectDB().finally(() => {
  if (!process.env.VERCEL) {
    app.listen(PORT, () => {
      console.log(`MERN Server listening on http://127.0.0.1:${PORT}`);
    });
  }
});

module.exports = app;
