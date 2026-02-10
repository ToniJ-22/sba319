const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGO_URI;
let db;

const connectDB = async () => {
  if (db) return db; 
  try {
    const client = new MongoClient(uri);
    await client.connect();
    db = client.db();
    console.log("MongoDB connected ✅");
    return db;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    throw err;
  }
};

module.exports = connectDB;


