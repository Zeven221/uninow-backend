import { Router } from "express";
import * as tagController from "../controllers/tagControllers.js";
import { authenticate } from "../middleware/authenticate/authenticate.js";
import { requireAdmin } from "../middleware/authenticate/requireAdmin.js";
const router = Router();
router.get("/tags", tagController.getAllTags);
router.get("/tags/:tagId", tagController.getTagById);
router.post("/tags", authenticate, requireAdmin, tagController.createTag);
router.delete("/tags/:tagId", authenticate, requireAdmin, tagController.deleteTag);
router.patch("/tags/:tagId", authenticate, requireAdmin, tagController.updateTag);
export default router