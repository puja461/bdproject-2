const mongoose = require("mongoose");
const { MONGO_URI } = require('./envConfig');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
