import Customer from "../models/customer.modal.js"
export const CustomerServiceCreate = async (data) => {
    const { userId, username, email, phone, gender, birthday, address ,status } = data
    const existingCustomer = await Customer.findOne({ username })
    if (existingCustomer) {
        throw new Error("Username này đã tồn tại!")
    }
    const newCustomer = await Customer.create({
userId, username, email, phone, gender, birthday, address ,status 
    })
    return newCustomer
} 
export const CustomerServiceGetAll = async () => {
    return  await Customer.find()
}
export const CustomerServiceUpdate = async (id, data) => {
    const updateCustomer = await Customer.findByIdAndUpdate(id, data, { new: true })
    if (!updateCustomer) {
        throw new Error("Không tìm thấy hồ sơ khách hàng với ID này!")
    }
    return updateCustomer
}
export const CustomerServiceDelete = async (id) => {
    const deleteCustomer = await Customer.findByIdAndDelete(id, { new: true })
    if (!deleteCustomer) {
        throw new Error("Không tìm thấy ID để xoá")
    }
    return deleteCustomer
}
