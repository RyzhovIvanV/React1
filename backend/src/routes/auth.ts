import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { initDB } from "../db";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();
const SECRET = "SUPER_SECRET_KEY";

router.post("/register", async (req, res) => {
  const db = await initDB();
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const hash = await bcrypt.hash(password, 10);

  try {
    const result = await db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hash]
    );

    const user = {
      id: result.lastID,
      name,
      email,
    };

    const token = jwt.sign({ id: user.id }, SECRET);

    res.json({ token, user });
  } catch {
    res.status(400).json({ message: "User already exists" });
  }
});

router.post("/login", async (req, res) => {
  const db = await initDB();
  const { email, password } = req.body;

  const user = await db.get(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    return res.status(400).json({ message: "Wrong password" });
  }

  const token = jwt.sign({ id: user.id }, SECRET);

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
});

router.get(
  "/profile",
  authMiddleware,
  async (req: AuthRequest, res) => {
    const db = await initDB();

    const user = await db.get(
      "SELECT id, name, email FROM users WHERE id = ?",
      [req.userId]
    );

    res.json(user);
  }
);

export default router;