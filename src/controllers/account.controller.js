import { AccountServiceCreate, AccountServiceGetAll,AccountServiceDelete,AccountServiceUpdate } from "../services/accout.service.js"

export const getAllAccount = async (req, res) => {
    try {
         const account = await AccountServiceGetAll()
    res.status(201).json({messsage: "Lấy toàn bộ danh sách tài khoản", data: account})
    } catch (error) {
        res.status(400).json({messsage:"Lỗi khi lấy danh sách",error:error.messsage })
    }
   
}
export const createAccount = async (req, res) => {
    console.log('req.body',req.body);
    
    try {
         const account = await AccountServiceCreate(req.body)
    res.status(201).json({messsage: "Tạo mới thành công", data: account})
    } catch (error) {
        console.log('error:error.messsage ',error );
        
        res.status(400).json({messsage:"Tạo mới thật bại!",error:error.messsage })
    }
   
}
export const updateAccount = async (req, res) => {
    try {
         const account = await AccountServiceUpdate(req.params.id, req.body)
    res.status(201).json({messsage: "Chỉnh sửa thành công TK", data: account})
    } catch (error) {
        res.status(400).json({messsage:"Lỗi khi chỉnh sửa TK",error:error.messsage })
    }
   
}
export const deleteAccount = async (req, res) => {
    try {
         const account = await AccountServiceDelete(req.params.id)
    res.status(201).json({messsage: "Xoá thành công tài khoản này!", data: account})
    } catch (error) {
        res.status(400).json({messsage:"Lỗi khi xoá tài khoản!",error:error.messsage })
    }
   
}