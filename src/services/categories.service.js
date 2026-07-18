import mongoose from "mongoose";
import Category from "../models/categories.modal.js";
import ParentCate from "../models/parentCategory.modal.js";
import Trash from "../models/trash.modal.js";

// Lấy tất cả danh mục đang hoạt động
export const CategoryServiceGetAll = async () => {
  const userData = await Category.find().populate("parentId", "nameParent");
  console.log("userData", userData);
  return userData;
};

// Tạo mới danh mục
export const CategoryServiceCreate = async (data) => {
  const { name, icon, color, parentId, status, description } = data;
  let currentParentCate = null;
  if (parentId && typeof parentId === "string") {
    if (mongoose.Types.ObjectId.isValid(parentId)) {
      currentParentCate = parentId;
    } else {
      const ParentCurrent = await ParentCate.findOne({ nameParent: parentId });
      if (!ParentCurrent) {
        throw new Error(`Không tìm thấy danh mục tổng có tên là "${parentId}"`);
      }
      currentParentCate = ParentCurrent ? ParentCurrent.id : ParentCurrent._id;
    }
  }
  const newCategory = await Category.create({
    name,
    icon,
    color,
    parentId: currentParentCate, // Lưu mã ID vào DB đúng thiết kế Schema
    status,
    description,
  });
  if (!newCategory) throw new Error("Không thể tạo danh mục!");
  return newCategory;
};

// Cập nhật danh mục
export const CategoryServiceUpdate = async (data, id) => {
  const updatedCategory = await Category.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!updatedCategory)
    throw new Error("Không tìm thấy danh mục cần cập nhật!");
  return updatedCategory;
};

// Xóa mềm (Chuyển vào thùng rác)
export const CategoryServiceSoftDelete = async (id) => {
  // Bước 1: Fetch dữ liệu category trước khi xóa
  const category = await Category.findById(id);
  if (!category) throw new Error("Danh mục muốn xóa không tồn tại!");

  // Bước 2: Soft delete - đánh dấu isDeleted = true
  const deletedCategory = await Category.findByIdAndUpdate(
    id,
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    { returnDocument: "after" },
  );

  // Bước 3: Tạo backup trong Trash collection
  await Trash.create({
    originalId: category._id,
    itemType: "Category",
    data: category.toObject(),
  });

  return deletedCategory;
};

// Khôi phục từ thùng rác (Discard ngược lại trạng thái cũ)
export const CategoryServiceRestore = async (id) => {
  const restoredCategory = await Category.findOneAndUpdate(
    { _id: id, isDeleted: true },
    {
      $set: {
        isDeleted: false,
        deletedAt: null,
      },
    },
    { new: true },
  );
  if (!restoredCategory)
    throw new Error("Danh mục không tồn tại trong thùng rác!");
  return restoredCategory;
};
