import {
  restoreCategory,
  softDeleteCategory,
  updateCategory,
  createCategory,
  getAllCategories,
} from "../controllers/categories.controller.js";
import express from "express";
const router = express.Router();
router.patch("/restore/:id", restoreCategory);
router.patch("/delete/:id", softDeleteCategory);
router.put("/:id", updateCategory);
router.post("/", createCategory);
router.get("/", getAllCategories);
export default router;
