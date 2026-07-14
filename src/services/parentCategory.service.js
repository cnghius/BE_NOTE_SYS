import ParentCate from "../models/parentCategory.modal.js";
export const ParentCateGet = async () => {
  const Parent = await ParentCate.find();
  return Parent;
};
export const ParentCateCreate = async (data) => {
  const { nameParent, codeParent, descriptionParent } = data;
  const newParent = await ParentCate.create({
    nameParent,
    codeParent,
    descriptionParent,
  });
  if (!newParent) {
    throw new Error("Không tìm thấy danh mục tổng");
  }
  return newParent;
};
export const ParentCateUpdate = async (id, data) => {
  const newParentUp = await ParentCate.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!newParentUp) {
    throw new Error("Không tìm thấy danh mục tổng");
  }
  return newParentUp;
};
export const ParentCateDelete = async (id) => {
  const deleteParent = await ParentCate.findByIdAndDelete(id);
  if (!deleteParent) {
    throw new Error("Không tìm thấy id để xoá");
  }
  return deleteParent;
};
