import {
  moveToTrashNoteService,
  moveTrashCategoryService,
  getTrashService,
  deleteForeverService,
  restoreTrashService,
} from "../services/trash.service.js";

// Chuyển Note vào thùng rác
export const moveToTrashNote = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await moveToTrashNoteService(id);

    res.status(200).json({
      success: true,
      message: "Đã chuyển ghi chú vào thùng rác",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Chuyển Category vào thùng rác
export const moveToTrashCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await moveTrashCategoryService(id);

    res.status(200).json({
      success: true,
      message: "Đã chuyển danh mục vào thùng rác",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Lấy danh sách thùng rác
export const getTrash = async (req, res) => {
  try {
    const trash = await getTrashService();

    res.status(200).json({
      success: true,
      message: "Lấy danh sách thùng rác thành công",
      data: trash,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Xóa vĩnh viễn
export const deleteForever = async (req, res) => {
  try {
    const result = await deleteForeverService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Xóa vĩnh viễn thành công",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
export const RestoreTrashById = async (req, res) => {
  try {
    const result = await restoreTrashService(req.params.id);
    res.status(200).json({
      message: "Khôi phục thành công",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
