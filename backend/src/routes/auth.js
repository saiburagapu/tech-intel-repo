import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

// Simple in-memory "users" for demo purposes only.
const users = [
  { id: 1, email: "admin@example.com", role: "admin" },
  { id: 2, email: "user@example.com", role: "user" }
];

router.post("/login", (req, res) => {
  const { email } = req.body || {};
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials (demo: use admin@example.com or user@example.com)" });
  }
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "change-me",
    { expiresIn: "7d" }
  );
  res.json({ token, user });
});

export default router;
