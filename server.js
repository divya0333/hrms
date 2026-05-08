// server.js

const { MongoClient } = require("mongodb");
require("dotenv").config(); // .env file se variable read karne ke liye

const uri = process.env.MONGO_URI; // .env me defined connection string

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ MongoDB se successfully connect ho gaya!");

    
    const db = client.db("testDB");
    const collection = db.collection("users");

      
    const result = await collection.insertOne({ name: "Divya", role: "Admin" });
    console.log("📝 Data insert hua with ID:", result.insertedId);

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.close();
  }
}
run();