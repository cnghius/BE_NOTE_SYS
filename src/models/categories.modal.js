import mongoose from "mongoose";
import "./parentCategory.modal.js";

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Tên danh mục là bắt buộc"],
      trim: true,
    },
    color: {
      type: String,
      default: "#1677ff", // Khớp với giá trị mặc định nếu FE không gửi
    },
    icon: {
      type: String,
      default: "folder",
    },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParentCategory",
      default: null, // null biểu thị đây là danh mục cha cao nhất
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active", // Khớp với initialValue="active" của Antd
    },
    description: {
      type: String,
      default: "",
    },
    //Xoá mềm nội dung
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
CategorySchema.pre(/^find/, function () {
  const filter = this.getFilter();
  if (filter.isDeleted === undefined) {
    this.where({ isDeleted: false });
  }
});
export default mongoose.model("Category", CategorySchema);
