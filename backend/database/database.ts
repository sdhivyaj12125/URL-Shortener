import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGO_URL;


export async function connectDB() {
  await mongoose.connect(mongoUrl);
  console.log("MongoDB connected");
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
}, { timestamps: true });

const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  clicks: { type: Number, default: 0 },
  expiresAt: { type: Date, default: null },
  lastAccessedAt: { type: Date, default: null },
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);
export const Url = mongoose.model("Url", urlSchema);
