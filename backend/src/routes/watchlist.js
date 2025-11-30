import { Router } from "express";
import { requireAuth } from "../utils/requireAuth.js";

const router = Router();

// in-memory watchlist keyed by userId
const watchlistByUser = new Map();

router.get("/", requireAuth, (req, res) => {
  const items = watchlistByUser.get(req.user.id) || [];
  res.json(items);
});

router.post("/", requireAuth, (req, res) => {
  const { tech_card_id } = req.body || {};
  if (!tech_card_id) return res.status(400).json({ error: "tech_card_id is required" });

  const items = watchlistByUser.get(req.user.id) || [];
  if (!items.find(i => i.tech_card_id === tech_card_id)) {
    items.push({
      id: items.length + 1,
      tech_card_id,
      note: "",
      created_at: new Date().toISOString()
    });
    watchlistByUser.set(req.user.id, items);
  }
  res.json(items);
});

router.delete("/:techCardId", requireAuth, (req, res) => {
  const techCardId = Number(req.params.techCardId);
  const items = watchlistByUser.get(req.user.id) || [];
  const filtered = items.filter(i => i.tech_card_id !== techCardId);
  watchlistByUser.set(req.user.id, filtered);
  res.json({ success: true });
});

export default router;
