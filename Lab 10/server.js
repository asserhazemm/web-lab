const mongoose = require('mongoose');
const app = require('./app');

// Configuration comes from the environment: .env locally, Docker, or Railway variables
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('MONGO_URI is not set. Add it to .env or the environment.');
  process.exit(1);
}

// Connect to MongoDB first, then listen on all interfaces so Docker/Railway can reach the app
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Connection failed:', error.message);
    process.exit(1);
  });
