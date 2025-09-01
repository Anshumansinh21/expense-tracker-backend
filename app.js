import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import "./db.js"; // Mongo connection
import expenseRoutes from "./routes/expenses.js";

const app = express();

// CORS (Netlify frontend -> Render backend)
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/expenses", expenseRoutes);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
