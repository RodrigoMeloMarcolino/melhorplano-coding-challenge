import { Router } from "express";
import {
  allPlans,
  filteredPlans,
  planRecommendation,
  planSearch,
} from "../controllers/planController";

const router = Router();

router.get("/", allPlans);
router.get("/filtered", filteredPlans);
router.get("/search", planSearch);
router.get("/recommendation", planRecommendation)

export default router;
