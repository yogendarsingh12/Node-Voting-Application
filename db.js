
const mongoose = require('mongoose');

const DB_URI = 'mongodb://localhost:27017/Votingdatabase';

mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db=mongoose.connection;
db.on('connected', () => {
  console.log('MongoDB connected successfully');
});

db.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

db.on('disconnected', () => {
  console.log(' MongoDB disconnected');
});


module.exports = db;
