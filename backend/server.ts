import "dotenv/config";
import express from "express";
import { connectDB } from "./database/database";
import authController from "./controllers/authController";
import urlController from "./controllers/urlController";
import { visitShortUrl } from "./services/urlService";

const app = express();
app.use(express.json());

app.use("/api/auth", authController);
app.use("/api/urls", urlController);

// Opening a short link updates its click count and redirects to the original URL.
app.get("/:shortCode", async (req, res) => {
  try {
    const originalUrl = await visitShortUrl(req.params.shortCode);
    res.redirect(originalUrl);
  } catch (error) {
    res.status(404).send((error as Error).message);
  }
});

connectDB().then(() => {
  app.listen(5000, () => console.log("Server running at http://localhost:5000"));
});
