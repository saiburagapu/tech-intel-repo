import { Router } from "express";
import authRouter from "./auth.js";
import techRouter from "./tech.js";
import watchlistRouter from "./watchlist.js";
import matchRouter from "./match.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/tech", techRouter);
router.use("/watchlist", watchlistRouter);
router.use("/match", matchRouter);

export default router;
