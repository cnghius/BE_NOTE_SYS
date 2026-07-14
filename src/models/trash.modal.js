import mongoose from "mongoose";

const TrashSchema = new mongoose.Schema(
  {
    // 1. Lưu ID gốc của bản ghi để tránh khôi phục trùng lặp hoặc dùng để ghi đè nếu cần
    originalId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true, // Đánh index để sau này tìm kiếm/khôi phục cực nhanh
    },

    // 2. Phân loại loại dữ liệu bị xóa (Để Backend biết sẽ khôi phục vào bảng nào)
    itemType: {
      type: String,
      required: true,
      enum: ["Note", "Category"],
      index: true,
    },

    // 3. TRƯỜNG QUAN TRỌNG NHẤT: Lưu toàn bộ dữ liệu của Note/Category dưới dạng Object động
    data: {
      type: mongoose.Schema.Types.Mixed, // Cho phép lưu bất kỳ cấu trúc JSON nào (Flexible)
      required: true,
    },

    // 4. Lưu lại ngày xóa để hiển thị lên UI Form của bạn
    deletedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: false, // Không cần thiết vì đã có deletedAt làm mốc thời gian chính
  },
);

export default mongoose.model("Trash", TrashSchema);
