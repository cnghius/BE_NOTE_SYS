import express from "express";
import {
  getAllParentCate,
  createParentCate,
  updateParentCate,
  deleteParentCate,
} from "../controllers/parentCategory.controller.js";
const router = express.Router();
router.get("/", getAllParentCate);
router.post("/", createParentCate);
router.delete("/:id", deleteParentCate);
router.put("/:id", updateParentCate);
export default router;
