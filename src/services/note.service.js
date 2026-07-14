import Note from "../models/note.modal.js";
import Trash from "../models/trash.modal.js";
export const NoteServiceGetAll = async () => {
  return await Note.find();
};
export const NoteServiceCreate = async (data) => {
  const {
    title,
    categoryId,
    priority,
    status,
    tags,
    reminder,
    content,
    pinned,
  } = data;
  const newNote = await Note.create({
    title,
    categoryId,
    priority,
    status,
    tags,
    reminder,
    content,
    pinned,
  });
  if (!newNote) {
    throw new Error("Không có ghi chú nào! ");
  }
  return newNote;
};
export const NoteServiceUpdate = async (data, id) => {
  const newUpdateNote = await Note.findByIdAndUpdate(id, data, { new: true });
  if (!newUpdateNote) {
    throw new Error("Chưa có bản sửa! ");
  }
  return newUpdateNote;
};
export const NoteDeletSerice = async (id) => {
  // Bước 1: Fetch dữ liệu note trước khi xóa
  const note = await Note.findById(id);
  if (!note) {
    throw new Error("Ghi chú muốn xoá chưa tồn tại!");
  }

  // Bước 2: Soft delete - đánh dấu isDeleted = true
  const deletedNote = await Note.findByIdAndUpdate(
    id,
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    {
      new: true,
    },
  );

  // Bước 3: Tạo backup trong Trash collection
  await Trash.create({
    originalId: note._id,
    itemType: "Note",
    data: note.toObject(),
  });

  return deletedNote;
};

export const NoteResoteSerice = async (id, data) => {
  const restoreNote = await Note.findOneAndUpdate(
    { _id: id, isDeleted: true },
    {
      $set: {
        isDeleted: false,
        deletedAt: null,
      },
    },
    {
      new: true,
    },
  );
  if (!restoreNote) {
    throw new Error("Ghi chú muốn khôi phúc chưa tồn tại!");
  }
  return restoreNote;
};
