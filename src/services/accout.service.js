import Account from '../models/accout.modal.js'
import RoleModal from '../models/permission.model.js'
export const AccountServiceGetAll = async () => {
    const userData = await Account.find().populate('roleSlugId', 'roleName permissions');
    console.log('userData',userData);
    return userData
}
export const AccountServiceCreate = async (data) => {
    const { fullName, username, email, password, roleSlugId } = data
    // const createAccount = Account.create({ fullName, username, email, password, roleSlugId })
     const roleValue = roleSlugId.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/([^0-9a-z-\s_])/g, '') // Giữ lại dấu gạch dưới nếu có
        .replace(/(\s+)/g, '_')
        .trim();
    if (!fullName || !roleValue ||!roleSlugId ) {
         throw new Error("Vui lòng nhập đầu đủ")
    }
    const isExsitingRole = await RoleModal.findOne({ roleSlug: roleValue })
    if (roleValue !== "admin") {
         if (!isExsitingRole) {
        throw new Error("Vai trò này chưa được khởi tạo. Cần khởi tạo vai trò!")
        }
    }
    const roleId = isExsitingRole ? isExsitingRole._id : isExsitingRole.id
    console.log('roleId',roleId);
    
    const isExsitingUserAccount = Account.findOne({username})
    if (!isExsitingUserAccount) {
       throw new Error("Tên đăng nhập (NV) này đã tồn tại. Cần tên khác!")
    }
    const payload = {
        fullName: fullName.trim(),
        username: username.trim(),
        email: email ? email.trim() : undefined,
        password,
       // roleSlugId: roleValue,
         roleSlugId:roleId,
    };

    const userData = await Account.create(payload)
    const dataAccout = {
        id: userData._id,
        fullName: userData.fullName,
        username: userData.username,
        role: userData.roleSlugId
    }
    return  dataAccout
}
export const AccountServiceUpdate = async (id, data) => {
    const updateAccount =  await Account.findByIdAndUpdate(id, data, { new: true })
    if (!updateAccount) {
        throw new Error("ID này chưa tồn tại")
    }
    return updateAccount
}
export const AccountServiceDelete = async (id) => {
    const deleteAccount = await Account.findByIdAndDelete(id)
    if (!deleteAccount) {
        throw new Error("ID xoá chưa tồn tại")
    }
    return deleteAccount
}