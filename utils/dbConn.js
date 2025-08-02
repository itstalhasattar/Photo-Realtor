// utils/dbConn.js
import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config();

const uri = process.env.DB_URI

const dbConnect = async () => {
  try {
   
    await mongoose.connect(uri);

    console.log("Connected to MongoDB via Mongoose Hosted on Atlas");
  } catch (err) {
    console.error(" Mongoose connection error:", err.message);
    process.exit(1); // Stop app if DB connection fails
  }
};

export default dbConnect;
