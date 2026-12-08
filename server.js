
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "https://mohni5256-bot.github.io"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "MehVibe Studio",
    status: "Backend is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MehVibe Studio Backend Ready"
  });
});

app.post("/api/generate", (req, res) => {
  res.status(501).json({
    success: false,
    message: "AI video API is not connected yet"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("MehVibe Studio server started");
});
