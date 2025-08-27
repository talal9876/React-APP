const { MongoClient } = require("mongodb");
require("dotenv").config();

let db;
let client;

async function connectDB() {
  client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  console.log("MongoDB connected");
  db = client.db(); 
}

function getDB() {
  if (!db) throw new Error("DB not connected");
  return db;
}

async function closeDB() {
  if (client) await client.close();
}

module.exports = { connectDB, getDB, closeDB };
