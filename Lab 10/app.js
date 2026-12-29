const express = require('express');
const courseRouter = require('./routes/courseRouter');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());

// Health endpoint used by Docker, Railway and the CI test
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Course endpoints (same API as Lab 9)
app.use('/courses', courseRouter);

// No route matched
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler (4 parameters): bad input gives 400, anything else 500
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(err.status || 500).json({ message: 'Something went wrong' });
});

module.exports = app;
