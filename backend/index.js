import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();

app.use(cors());
app.use(express.json());


// 👇 WRITE YOUR SEARCH ROUTE HERE
app.get("/api/search", async (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({ error: "Search query required" });
  }

  try {
    const formattedQuery = encodeURIComponent(query);

    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${formattedQuery}`
    );

    const data = await response.json();

    res.json({
      title: data.title,
      content: data.extract,
      url: data.content_urls?.desktop?.page,
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});


// 👇 SERVER STARTS HERE
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
