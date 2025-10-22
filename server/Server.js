import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

// ✅ Allow requests from your React app
app.use(cors());
app.use(express.json());

// ✅ Unsplash API setup
const UNSPLASH_ACCESS_KEY = "G14SQS_tidWt1C0bOsYcPrWwUNAaZxjUKvHFkUpNqhc";

app.get("/api/search", async (req, res) => {
  const query = req.query.q || "book cover";
  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&client_id=${G14SQS_tidWt1C0bOsYcPrWwUNAaZxjUKvHFkUpNqhc}&per_page=15`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.errors || "Failed to fetch images from Unsplash",
      });
    }

    const images = data.results.map((img) => ({
      id: img.id,
      url: img.urls.small,
      full: img.urls.full,
      alt: img.alt_description,
    }));

    res.json({ images });
  } catch (error) {
    console.error("❌ Server Error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
