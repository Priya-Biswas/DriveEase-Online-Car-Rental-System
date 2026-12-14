import mongoose from "mongoose";

export default async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DB_NAME || "car-rental",
  });
  console.log("Database connected");
}
