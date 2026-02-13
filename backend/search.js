import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.get("/", async (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({ error: "Query required" });
  }

  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=${query}&format=json`;

  const response = await fetch(url);
  const data = await response.json();

  const page = Object.values(data.query.pages)[0];

  res.json({
    title: page.title,
    content: page.extract
  });
});

export default router;
