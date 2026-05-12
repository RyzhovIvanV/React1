import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth";
import taskRoutes from "./routes/tasks";

dotenv.config();

const app = express();

// FIX: withCredentials=true on the frontend requires explicit origin,
// not the wildcard that cors() uses by default.
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use("*", (_, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 8000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
