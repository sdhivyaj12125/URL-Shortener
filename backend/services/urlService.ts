import { randomBytes } from "crypto";
import { Url } from "../database/database";

export async function createShortUrl(originalUrl: string, userId: string, expiresAt?: string | null) {
  // Accept only complete HTTP/HTTPS URLs.
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(originalUrl);
  } catch {
    throw new Error("Enter a valid URL starting with http:// or https://");
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("Enter a valid URL starting with http:// or https://");
  }

  let expiry: Date | null = null;
  if (expiresAt) {
    expiry = new Date(expiresAt);
    if (Number.isNaN(expiry.getTime())) throw new Error("Enter a valid expiry date.");
    if (expiry <= new Date()) throw new Error("Expiry date must be in the future.");
  }

  // Generate a short code and retry if it is already used.
  let shortCode = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = randomBytes(4).toString("hex");
    const alreadyExists = await Url.findOne({ shortCode: code });
    if (!alreadyExists) {
      shortCode = code;
      break;
    }
  }
  if (!shortCode) throw new Error("Could not create a short link. Please try again.");

  return Url.create({ originalUrl: parsedUrl.toString(), shortCode, userId, expiresAt: expiry });
}

export function getUserUrls(userId: string) {
  return Url.find({ userId }).sort({ createdAt: -1 });
}

export async function visitShortUrl(shortCode: string) {
  const url = await Url.findOne({ shortCode });

  if (!url) throw new Error("Short URL not found.");
  if (url.expiresAt && url.expiresAt < new Date()) throw new Error("This short URL has expired.");

  url.clicks += 1;
  url.lastAccessedAt = new Date();
  await url.save();

  return url.originalUrl;
}
