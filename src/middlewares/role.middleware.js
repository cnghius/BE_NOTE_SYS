import jwt from "jsonwebtoken";
// impor mongoose from 'mongoose';
import Role from "../models/permission.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "JWT_SECRET_BACKUP_KEY";

// Lấy đúng Model "auth" mà bạn vừa gửi cấu hình schema
import AuthModel from "../models/auth.js";

// 🔐 1. Middleware Xác thực Token
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("authHeader", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Vui lòng đăng nhập hệ thống!" });
    }

    const token = authHeader.split(" ")[1];
    console.log("TOKEN VERIFY =", token);

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    console.log("req.user", req.user);

    next();
  } catch (error) {
    console.log("error", error);

    return res.status(401).json({
      success: false,
      message: "Phiên đăng nhập hết hạn hoặc không hợp lệ!",
    });
  }
};

// 🛡️ 2. Middleware Phân Quyền Động Quét Theo Chữ 'role' từ bảng auth
export const authorizeDynamic = async (req, res, next) => {
  try {
    const userPayload = req.user;
    console.log("userPayload", userPayload);

    if (!userPayload)
      return res
        .status(401)
        .json({ success: false, message: "Chưa xác thực!" });

    // 🌟 Tìm kiếm tài khoản trong bảng 'auth' trước
    let authInDb = await AuthModel.findById(userPayload.id || userPayload._id);

    // Nếu không tìm thấy trong auth, tìm trong Users model (tài khoản nhân viên)
    if (!authInDb) {
      const Users = (await import("../../src/models/users.js")).default;
      authInDb = await Users.findById(userPayload.id || userPayload._id);
    }

    if (!authInDb) {
      return res.status(403).json({
        success: false,
        message: "Tài khoản không tồn tại trên hệ thống!",
      });
    }

    // 👑 Đặc quyền Admin: Cho qua luôn không cần quét ma trận quyền
    if (authInDb.role === "admin") {
      return next();
    }

    // 🔍 ĐI TÌM MẢNG QUYỀN LINH ĐỘNG
    let roleConfig;

    // Nếu role là string (từ auth model)
    if (typeof authInDb.role === "string") {
      roleConfig = await Role.findOne({
        roleName: authInDb.role.toLowerCase(),
      });
    }
    // Nếu role là array hoặc không có role string, tìm từ roleSlugId reference
    else if (authInDb.roleSlugId) {
      roleConfig = await Role.findById(authInDb.roleSlugId);
    }

    if (!roleConfig) {
      const roleInfo =
        typeof authInDb.role === "string" ? authInDb.role : "unknown";
      return res.status(403).json({
        success: false,
        message: `Vai trò [${roleInfo}] chưa được cấu hình quyền!`,
      });
    }

    // 🔥 TỰ ĐỘNG TÍNH MÃ QUYỀN TỪ URL VÀ METHOD
    const method = req.method.toLowerCase(); // get, post, put, delete
    let moduleName = req.baseUrl.replace("/api/", ""); // Loại bỏ /api/ ở đầu URL

    if (moduleName === "dashboard") moduleName = "dashboard";
    if (moduleName === "customer") moduleName = "customer";
    if (moduleName === "account") moduleName = "account";
    if (moduleName === "category") moduleName = "category";
    if (moduleName === "note") moduleName = "note";
    if (moduleName === "trash") moduleName = "trash";
    if (moduleName === "permission") moduleName = "permission";
    // if (moduleName === "therapist") moduleName = "therapist";
    // if (moduleName === "appointment") moduleName = "appointment";
    // if (moduleName === "staff") moduleName = "staff";
    // if (moduleName === "service") moduleName = "service";
    // if (moduleName === "product") moduleName = "product";
    // if (moduleName === "invoice") moduleName = "invoice";
    // if (moduleName === "inventory") moduleName = "inventory";
    // if (moduleName === "report") moduleName = "report";
    // if (moduleName === "revenue") moduleName = "revenue";
    // if (moduleName === "customer-report") moduleName = "customer-report";
    // if (moduleName === "service-report") moduleName = "service-report";
    // if (moduleName === "system") moduleName = "system";
    // if (moduleName === "permission") moduleName = "permission";
    // if (moduleName === "account") moduleName = "account";

    let action = "read";
    if (method === "post") action = "create";
    if (method === "put") action = "update";
    if (method === "delete" || method === "patch") action = "delete";

    const requiredPermission = `${action}:${moduleName}`; // Ví dụ: "create:customer"

    // Đối chiếu với mảng permissions linh động
    const hasPermission = roleConfig.permissions.includes(requiredPermission);
    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        message: `Từ chối! Tài khoản cấp [${authInDb.role}] cần có quyền [${requiredPermission}] để thực hiện.`,
      });
    }

    next();
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Lỗi hệ thống phân quyền!" });
  }
};
