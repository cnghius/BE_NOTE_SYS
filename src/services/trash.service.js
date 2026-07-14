import Note from "../models/note.modal.js";
import Trash from "../models/trash.modal.js";
import Category from "../models/categories.modal.js";
export const moveToTrashNoteService = async (id) => {
  const note = await Note.findById(id);
  if (!note) {
    throw new Error("Không tìm thấy ghi chú");
  }

  // Soft delete - đánh dấu isDeleted = true (khép với luồng xóa của note.service)
  const deletedNote = await Note.findByIdAndUpdate(
    id,
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    { new: true },
  );

  // Tạo backup trong Trash (hoặc update nếu đã tồn tại)
  await Trash.create({
    originalId: note._id,
    itemType: "Note",
    data: note.toObject(),
  });

  return deletedNote;
};

export const moveTrashCategoryService = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new Error("Không tìm thấy danh mục");
  }

  // Soft delete - đánh dấu isDeleted = true (khép với luồng xóa của categories.service)
  const deletedCategory = await Category.findByIdAndUpdate(
    id,
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    { new: true },
  );

  // Tạo backup trong Trash (hoặc update nếu đã tồn tại)
  await Trash.create({
    originalId: category._id,
    itemType: "Category",
    data: category.toObject(),
  });

  return deletedCategory;
};

export const getTrashService = async () => {
  return await Trash.find();
};
export const deleteForeverService = async (id) => {
  const trash = await Trash.findById(id);

  if (!trash) {
    throw new Error("Không tìm thấy dữ liệu trong thùng rác");
  }

  // Xóa vĩnh viễn từ cửa ngôn gốc (Note hoặc Category collection)
  const { itemType, originalId } = trash;
  if (itemType === "Note") {
    await Note.findByIdAndDelete(originalId);
  } else if (itemType === "Category") {
    await Category.findByIdAndDelete(originalId);
  }

  // Xóa bản ghi trong Trash
  await Trash.findByIdAndDelete(id);

  return trash;
};
