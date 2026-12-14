import mongoose from "mongoose";

export const isDatabaseReady = () => mongoose.connection.readyState === 1;

export default async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.error("Set MONGO_URI and restart the server.");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log("MongoDB connected");
  } catch (error) {
    const hint = error.code === "ENOTFOUND"
      ? "DNS lookup failed. Check the Atlas cluster and MONGO_URI hostname."
      : error.name;
    console.error(`MongoDB connection failed: ${hint}. Retrying in 15 seconds.`);
    setTimeout(connectDB, 15000);
  }
}
