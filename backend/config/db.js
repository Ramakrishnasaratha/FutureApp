const mongoose = require("mongoose");

/**
 * Connect to MongoDB Atlas using Mongoose.
 * Enforces the `futureapp` database name regardless of URI path.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === "your_mongodb_connection_string") {
    throw new Error(
      "MONGO_URI is not configured. Please set your MongoDB Atlas connection string in backend/.env."
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: "futureapp",
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Atlas connected: ${conn.connection.host} (db: ${conn.connection.name})`);
  } catch (error) {
    console.error("MongoDB Atlas connection error:", error.message);
    throw error;
  }
}

module.exports = connectDB;
