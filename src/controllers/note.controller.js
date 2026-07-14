import {
  NoteServiceCreate,
  NoteServiceGetAll,
  NoteServiceUpdate,
  NoteDeletSerice,
  NoteResoteSerice,
} from "../services/note.service.js";
export const getAllNote = async (req, res) => {
  try {
    const note = await NoteServiceGetAll();
    return res.status(200).json({ message: "Lấy toàn bộ ghi chú", data: note });
  } catch (error) {
    console.log("Lỗi tại getAllNote Controller:", error.message);

    // Đảm bảo viết chuẩn: error.message nằm ở vế giá trị của key 'error'
    return res.status(400).json({
      message: "Lấy ghi chú thất bại",
      error: error.message,
    });
  }
};
export const createNote = async (req, res) => {
  try {
    const note = await NoteServiceCreate(req.body);

    res.status(200).json({ message: "Tạo mới thành công ghi chú", data: note });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Tạo mới ghi chú thất bại", error: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await NoteServiceUpdate(req.body, req.params.id);
    res.status(200).json({ message: "Sửa mới thành công ghi chú", data: note });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Sửa mới ghi chú thất bại", error: error.message });
  }
};
export const deleteSoftNote = async (req, res) => {
  try {
    const note = await NoteDeletSerice(req.params.id);
    res.status(200).json({
      message: "Xoá vào thùng rác thành công ghi chú",
      data: note,
    });
  } catch (error) {
    res.status(400).json({ message: "Xoá thất bại", error: error.message });
  }
};
export const restoreNote = async (req, res) => {
  try {
    const note = await NoteResoteSerice(req.params.id);
    res
      .status(200)
      .json({ message: "Khôi phục ghi chú thành công", data: note });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Khôi phục ghi chú thất bại", error: error.message });
  }
};
