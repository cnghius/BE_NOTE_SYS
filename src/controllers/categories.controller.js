import {
  CategoryServiceGetAll,
  CategoryServiceCreate,
  CategoryServiceUpdate,
  CategoryServiceSoftDelete,
  CategoryServiceRestore,
} from "../services/categories.service.js";

export const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoryServiceGetAll();
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const newCategory = await CategoryServiceCreate(req.body);
    return res.status(201).json({
      success: true,
      message: "Tạo danh mục thành công",
      data: newCategory,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCategory = await CategoryServiceUpdate(req.body, id);
    return res.status(200).json({
      success: true,
      message: "Cập nhật thành công",
      data: updatedCategory,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const softDeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCategory = await CategoryServiceSoftDelete(id);
    return res.status(200).json({
      success: true,
      message: "Đã chuyển danh mục vào thùng rác",
      data: deletedCategory,
    });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const restoreCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const restoredCategory = await CategoryServiceRestore(id);
    return res.status(200).json({
      success: true,
      message: "Khôi phục danh mục thành công",
      data: restoredCategory,
    });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};
