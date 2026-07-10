import {
  loginService,
  registerService,
} from "../services/auth.service.js";

export const register = async (req, res) => {
  try {
    const result = await registerService(req.body);

    return res.status(200).json({
      success: true,
      message: "Đăng ký tài khoản và khởi tạo hồ sơ khách hàng thành công!",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const result = await loginService(
      req.body.email,
      req.body.password
    );

    return res.json({
      ...result,
      message: "Đăng nhập thành công",
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};