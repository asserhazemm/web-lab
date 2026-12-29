const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = 5000;
// Set MONGODB_URI in a .env file (keeps your password out of the code)
const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course-api';

app.use(express.json());             // turns a JSON body into req.body
app.use('/courses', courseRouter);   // mount the router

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

// Connect to the database first, then accept requests
mongoose.connect(URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((error) => console.error('Connection failed:', error.message));
