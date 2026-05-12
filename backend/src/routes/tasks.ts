import { Router } from "express";

import { initDB } from "../db";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// Helper: SQLite stores booleans as 0/1 integers.
// Convert to proper boolean so the frontend gets { completed: true/false }.
function normalizeTask(row: Record<string, unknown>) {
  return {
    ...row,
    completed: row.completed === 1 || row.completed === true,
  };
}

router.get("/", authMiddleware, async (req: AuthRequest, res) => {
  const db = await initDB();

  const tasks = await db.all(
    "SELECT * FROM tasks WHERE userId = ? ORDER BY id DESC",
    [req.userId]
  );

  res.json(tasks.map(normalizeTask));
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const db = await initDB();
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const result = await db.run(
    `INSERT INTO tasks (title, description, completed, userId, createdAt)
     VALUES (?, ?, 0, ?, ?)`,
    [title, description ?? "", req.userId, new Date().toISOString()]
  );

  const task = await db.get(
    "SELECT * FROM tasks WHERE id = ?",
    [result.lastID]
  );

  res.json(normalizeTask(task));
});

router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const db = await initDB();
  const { title, description } = req.body;
  const { id } = req.params;

  await db.run(
    "UPDATE tasks SET title = ?, description = ? WHERE id = ? AND userId = ?",
    [title, description, id, req.userId]
  );

  const task = await db.get(
    "SELECT * FROM tasks WHERE id = ?",
    [id]
  );

  res.json(normalizeTask(task));
});

router.patch(
  "/:id/complete",
  authMiddleware,
  async (req: AuthRequest, res) => {
    const db = await initDB();
    const { id } = req.params;

    await db.run(
      "UPDATE tasks SET completed = 1 WHERE id = ? AND userId = ?",
      [id, req.userId]
    );

    const task = await db.get(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    res.json(normalizeTask(task));
  }
);

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const db = await initDB();
  const { id } = req.params;

  await db.run(
    "DELETE FROM tasks WHERE id = ? AND userId = ?",
    [id, req.userId]
  );

  res.json({ success: true });
});

export default router;
