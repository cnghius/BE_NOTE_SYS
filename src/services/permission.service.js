import Permission from "../models/permission.model.js";
export const PermissionServiceGetAll = async () => {
  return await Permission.find();
};
export const PermissionServiceCreate = async (data) => {
    const { roleName, permissions, status } = data;
    console.log('data',data);
    
  const roleSlug = roleName
    .toLowerCase() // 1. Chuyển hết thành chữ thường
    .normalize("NFD") // 2. Tách các ký tự dấu tiếng Việt ra
    .replace(/[\u0300-\u036f]/g, "") // 3. Xóa sạch các ký tự dấu đó đi
    .replace(/[đĐ]/g, "d") // 4. Đổi riêng chữ 'đ' thành 'd'
    .replace(/([^0-9a-z-\s])/g, "") // 5. Xóa hết ký tự đặc biệt nếu có
    .replace(/(\s+)/g, "_") // 6. Biến khoảng trắng thành dấu gạch dưới _
    .trim(); // 7. Cắt bỏ khoảng trống thừa ở 2 đầu
  if (!roleName || !Array.isArray(permissions)) {
    throw new Error("Dữ liệu không hợp lệ. Vui lòng nhập đầy đủ");
  }
  const updateRole = await Permission.findOneAndUpdate(
    {
      roleSlug: roleSlug,
    },
    { roleName:roleName.toLowerCase(), permissions: permissions, status: status || "active" },
    {
      new: true,
      upsert: true,
    },
  );
  return updateRole;
};
export const PermissionServiceUpdate = async (id, data) => {
    const updatePermision = await Permission.findByIdAndUpdate(id, data, { new: true })
    if (!updatePermision) {
        throw new Error("Không tìm thấy quyền với ID này!")
    }
    return updatePermision
}
export const PermissionServiceDelete = async (id) => {
    const deletePermission = await Permission.findByIdAndDelete(id, { new: true })
    if (!deletePermission) {
        throw new Error("Không tìm thấy ID để xoá")
    }
    return deletePermission
}
