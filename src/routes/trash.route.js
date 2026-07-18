import express from "express";

import {
  moveToTrashNote,
  moveToTrashCategory,
  getTrash,
  deleteForever,
  RestoreTrashById,
} from "../controllers/trash.controller.js";

const router = express.Router();

// Lấy danh sách thùng rác
router.get("/", getTrash);

// Chuyển note vào thùng rác
router.patch("/note/:id", moveToTrashNote);

// Chuyển category vào thùng rác
router.patch("/category/:id", moveToTrashCategory);

// Xóa vĩnh viễn
router.delete("/:id", deleteForever);
router.patch("/restore/:id", RestoreTrashById);
export default router;
