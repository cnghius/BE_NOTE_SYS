import { CustomerServiceCreate, CustomerServiceDelete, CustomerServiceGetAll, CustomerServiceUpdate } from "../services/customer.service.js"

export const getAllCustomers = async (req, res) => {
    try {
          const customer = await CustomerServiceGetAll()
    res.status(200).json({ message: 'Lấy danh sách KH thành công', data: customer })
    
    } catch (error) {
        res.status(400).json ({message:'Không tồn tại danh sách KH',error:error.message})
    }
}
export const createCustomer = async (req, res) => {
    try {
        const customer = await CustomerServiceCreate(req.body)
        res.status(200).json({message:'Tạo hồ sơ khách hàng thành công', data: customer})
    } catch (error) {
        res.status(400).json({message:"Tạo không thành công", error:error.message})
    }
}
export const updateCustomer = async (req, res) => {
    try {
        const customer = await CustomerServiceUpdate(req.params.id, req.body)
        res.status(200).json({message:'Cập nhật hồ sơ khách hàng thành công', data: customer})
    } catch (error) {
        res.status(400).json({message:"Cập nhật không thành công", error:error.message})
    }
}
export const deleteCustomer = async (req, res) => {
    try {
        const customer =await CustomerServiceDelete(req.params.id)
        res.status(200).json({ message: 'Xoá hồ sơ khách hàng thành công', data: customer })
        
    } catch (error) {
        res.status(400).json({ message: 'Xoá hồ sơ khách hàng không thành công',error:error.message })
    }
}