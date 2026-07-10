import mongoose from 'mongoose';
const RoleSchema = new mongoose.Schema({
  // Sử dụng chữ viết thường để làm key liên kết (ví dụ: 'manager', 'customer')
  roleName: { 
    type: String, 
    required: true, 
    lowercase: true 
  },
  roleSlug: { 
    type: String, 
    required: true, 
    lowercase: true,
    unique: true
  }, // Mã hệ thống: "le_tan", "admin", "manager" -> Giá trị này sẽ nạp vào trường 'role' của bảng Users
  // Mảng chứa các chuỗi quyền linh động được tích chọn từ FE (ví dụ: ["read:customer", "create:invoice"])
  permissions: { 
    type: [String], 
    default: [] 
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  } 
}, { 
  timestamps: true,
  versionKey: false 
});

export default mongoose.model('Role', RoleSchema)