import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../database/database";

export async function registerUser(name: string, email: string, password: string) {
  const cleanEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email: cleanEmail });
  if (existingUser) throw new Error("Email already registered.");

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email: cleanEmail, password: hashedPassword });

  return {
    token: makeToken(user._id.toString()),
    user: { _id: user._id, name: user.name, email: user.email },
  };
}

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) throw new Error("Wrong email or password.");

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) throw new Error("Wrong email or password.");

  return {
    token: makeToken(user._id.toString()),
    user: { _id: user._id, name: user.name, email: user.email },
  };
}

function makeToken(userId: string) {
  return jwt.sign({ userId }, process.env.JWT_SECRET || "simple-secret", { expiresIn: "7d" });
}
