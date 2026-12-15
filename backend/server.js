const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(helmet());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({ ok: true, service: "FutureApp API" });
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, message: "API route not found." });
});

app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ ok: false, message: "Internal server error." });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`FutureApp backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start FutureApp backend:", error.message);
    process.exit(1);
  }
}

startServer();
