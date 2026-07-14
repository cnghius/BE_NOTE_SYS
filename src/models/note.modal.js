import mongoose from "mongoose";
import "./categories.modal.js";
const NoteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Tiêu đề ghi chú là bắt buộc"],
      trim: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Danh mục là bắt buộc"],
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["active", "archived"],
      default: "active",
    },
    tags: {
      type: [String], // Lưu mảng danh sách tags dạng chuỗi
      default: [],
    },
    reminder: {
      type: Date, // Nhận chuỗi ngày tháng ISO từ DatePicker gửi lên
      default: null,
    },
    content: {
      type: String,
      required: [true, "Nội dung ghi chú là bắt buộc"],
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    // --- QUẢN LÝ XÓA MỀM CHO DANH MỤC ---
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);
// Chạy midd trước để lọc các trường đã xoá (mềm). Không xoá hoàn toàn có thể khôi phục được
NoteSchema.pre(/^find/, function () {
  const filter = this.getFilter();
  if (filter.isDeleted === undefined) {
    this.where({ isDeleted: false });
  }
});
export default mongoose.model("Note", NoteSchema);
