import { PermissionServiceCreate, PermissionServiceDelete, PermissionServiceGetAll, PermissionServiceUpdate } from "../services/permission.service.js"

export const getAllPermission = async (req, res) => {
 try {
     const permission = await PermissionServiceGetAll()
     res.status(200).json({message: "Lấy danh sách quyền thành công", data: permission})
 } catch (error) {
    res.status(400).json({message:"Lấy danh sách thất bại", error: error.message})
 }
}
export const createPermission = async (req, res) => {
    try {
        const permission = await PermissionServiceCreate(req.body) 
        res.status(200).json({message:"Cấp quyền thành công", data: permission})
    }
    catch (error) {
        res.status(400).json({message:"Cấp quyền thất bại", error: error.message})
    }
}
export const updatePermission = async (req, res) => {
    try {
        const permission = await PermissionServiceUpdate(req.params.id, req.body)
        res.status(200).json({message:"Cập nhập quyền thành công!", data: permission})
    } catch (error) {
        res.status(400).json({message:"Cập nhập quyền thật bại", error: error.message})
    }
}
export const deletePermisson = async (req, res) => {
    try {
        const permission = await PermissionServiceDelete(req.params.id)
        res.status(200).json({message: "Xoá quyền thành công", data: permission})
    } catch (error) {
        res.status(400).json({message: "Xoá quyền thất bại", error: error.message})
    }
}