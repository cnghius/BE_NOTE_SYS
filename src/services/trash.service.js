import Note from "../models/note.modal.js";
import Trash from "../models/trash.modal.js";
import mongoose from "mongoose";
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
  // Chỉ lấy những bản ghi trong thùng rác mà dữ liệu gốc của nó vẫn đang ở trạng thái bị xóa (isDeleted: true)
  return await Trash.find({ "data.isDeleted": false });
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
}; //Khôi phục lại dựa trên originalId
// export const restoreTrashService = async (id) => {
//   const trash = await Trash.findById(id);
//   console.log("trash", trash);
//   if (!trash) {
//     throw new Error("Không tìm thấy dữ liệu cần khôi phục trong thùng rác");
//   }
//   const { itemType, originalId } = trash;
//   const validObjectId = new mongoose.Types.ObjectId(originalId);
//   if (itemType === "Note") {
//     const originalNote = await Note.findById(validObjectId);
//     if (!originalNote) {
//       throw new Error("Không tìm thấy dữ liệu gốc của ghi chú để khôi phục");
//     }
//     await Note.findByIdAndUpdate(validObjectId, {
//       $set: { isDeleted: false },
//       $unset: { deletedAt: "" }, // Xóa hẳn trường deletedAt đi cho sạch data
//     });
//   } else if (itemType === "Category") {
//     const originalCategory = await Category.findById(originalId);
//     console.log("originalCategory", originalCategory);
//     if (!originalCategory) {
//       console.log("voriginalId", originalId);

//       throw new Error("Không tìm thấy dữ liệu gốc của ghi chú để khôi phục");
//     }
//     await Category.findByIdAndUpdate(validObjectId, {
//       $set: { isDeleted: false, status: "active" },
//       $unset: { deletedAt: "" }, // Xóa hẳn trường deletedAt đi cho sạch data
//     });
//   }
//   await Trash.findByIdAndDelete(id);
//   console.log("voriginalId", validObjectId);
//   return {
//     _id: id,
//     itemType: itemType,
//     originalId: originalId,
//   };
// };
export const restoreTrashService = async (id) => {
  const trash = await Trash.findById(id);
  if (!trash) {
    throw new Error("Không tìm thấy dữ liệu cần khôi phục trong thùng rác");
  }

  const { itemType, originalId, data: savedData } = trash;

  // Ép kiểu originalId về ObjectId chuẩn để tránh lỗi tìm kiếm trả về null
  const validObjectId = new mongoose.Types.ObjectId(originalId);

  if (itemType === "Category") {
    // Tìm kiếm mọi bản ghi gốc, bao gồm cả đang bị soft deleted
    let originalCategory = await Category.findOne({
      _id: validObjectId,
      isDeleted: { $in: [true, false] },
    });

    const restoreData = {
      ...savedData,
      isDeleted: false,
      status: "active",
    };
    delete restoreData.deletedAt;

    if (!originalCategory) {
      await Category.findOneAndUpdate(
        { _id: validObjectId, isDeleted: { $in: [true, false] } },
        { $set: restoreData },
        { upsert: true, returnDocument: "after" },
      );
    } else {
      await Category.findOneAndUpdate(
        { _id: validObjectId, isDeleted: { $in: [true, false] } },
        {
          $set: { isDeleted: false, status: "active" },
          $unset: { deletedAt: "" },
        },
        { returnDocument: "after" },
      );
    }
  } else if (itemType === "Note") {
    // Áp dụng tương tự cho Note
    let originalNote = await Note.findOne({
      _id: validObjectId,
      isDeleted: { $in: [true, false] },
    });

    if (!originalNote) {
      await Note.findOneAndUpdate(
        { _id: validObjectId, isDeleted: { $in: [true, false] } },
        { $set: { ...savedData, isDeleted: false }, $unset: { deletedAt: "" } },
        { upsert: true, returnDocument: "after" },
      );
    } else {
      await Note.findOneAndUpdate(
        { _id: validObjectId, isDeleted: { $in: [true, false] } },
        {
          $set: { isDeleted: false },
          $unset: { deletedAt: "" },
        },
        { returnDocument: "after" },
      );
    }
  }

  // Xóa rác thành công
  await Trash.findByIdAndDelete(id);

  return {
    _id: id,
    itemType: itemType,
    originalId: originalId,
  };
};
