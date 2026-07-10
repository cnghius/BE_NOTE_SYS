import mongoose from "mongoose";
import './auth.js'; 
const customerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "auth",
    },
    username: {
        type: String,
        required: true,// Bắt buộc phải nhập username khi đăng ký tài khoản

    },
    email: {
        type: String,
        required: true,
        unique: true // Đảm bảo email là duy nhất trong cơ sở dữ liệu
    }, 
    phone: {
        type: String,
        required: true,
        unique: true 
    },
    gender: {
        type: String,
        enum: ["male","female", "other"] // chỉ cho phép chọn 1 trong 3 
    },
    birthday: {
        type: Date,
        required: true
    },
    address : {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },

     
}, {
    timestamps: true  // Tự động thêm trường createdAt và updatedAt vào schema
})
export default mongoose.model("Customer", customerSchema);
