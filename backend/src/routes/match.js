import { Router } from "express";
import { requireAuth } from "../utils/requireAuth.js";

const router = Router();

// For now, this just echoes back a stub list of matches.
router.post("/", requireAuth, (req, res) => {
  const { problem_description } = req.body || {};
  if (!problem_description) {
    return res.status(400).json({ error: "problem_description is required" });
  }

  res.json({
    matches: [
      {
        id: 1,
        ai_summary: "Placeholder match for: " + problem_description
      },
      {
        id: 2,
        ai_summary: "Another placeholder match for: " + problem_description
      }
    ]
  });
});

export default router;
