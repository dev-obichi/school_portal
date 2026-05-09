const mongoose = require('mongoose');
require('dotenv').config(); // ← Must be called before accessing process.env

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('Connection failed!', err);
    process.exit(1);
  }
};

module.exports = connectDb;