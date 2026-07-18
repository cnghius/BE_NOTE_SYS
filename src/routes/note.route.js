import express from "express";
import {
  createNote,
  deleteSoftNote,
  getAllNote,
  updateNote,
} from "../controllers/note.controller.js";

const router = express.Router();

// [GET] Lấy danh sách ghi chú (Màn hình chính - Tự ẩn đồ đã xóa nhờ Middleware)
router.get("/", getAllNote);

// [POST] Tạo mới một ghi chú
router.post("/", createNote);

// [PUT] Cập nhật thông tin ghi chú theo ID
router.put("/:id", updateNote);

// [PATCH] Xóa mềm ghi chú (Chuyển vào thùng rác)
router.patch("/:id", deleteSoftNote);

export default router;
