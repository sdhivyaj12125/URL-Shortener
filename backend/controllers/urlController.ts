import { Router } from "express";
import jwt from "jsonwebtoken";
import { createShortUrl, getUserUrls, visitShortUrl } from "../services/urlService";

const router = Router();

function getUserId(req: any) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) throw new Error("Please login.");

  const data = jwt.verify(token, process.env.JWT_SECRET || "simple-secret") as { userId: string };
  return data.userId;
}

router.post("/", async (req, res) => {
  try {
    const userId = getUserId(req);
    const url = await createShortUrl(req.body.originalUrl, userId, req.body.expiresAt);
    res.status(201).json(url);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get("/", async (req, res) => {
  try {
    res.json(await getUserUrls(getUserId(req)));
  } catch (error) {
    res.status(401).json({ error: (error as Error).message });
  }
});

router.get("/visit/:shortCode", async (req, res) => {
  try {
    const originalUrl = await visitShortUrl(req.params.shortCode);
    res.redirect(originalUrl);
  } catch (error) {
    res.status(404).send((error as Error).message);
  }
});

export default router;
