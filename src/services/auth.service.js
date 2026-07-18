import jwt from "jsonwebtoken";
import Auth from "../models/auth.js";
import Customer from "../models/customer.modal.js";

export const registerService = async (data) => {
  const { username, email, password, phone } = data;

  const cleanEmail = email ? email.trim().toLowerCase() : "";

  const existingUser = await Auth.findOne({
    email: cleanEmail,
  });

  if (existingUser) {
    throw new Error("Email này đã được đăng ký tài khoản!");
  }

  const existingPhone = await Customer.findOne({
    phone,
  });

  if (existingPhone) {
    throw new Error("Số điện thoại này đã được sử dụng!");
  }

  const newAccount = new Auth({
    username,
    email: cleanEmail,
    password,
    role: "customer",
  });

  const savedAccount = await newAccount.save();

  const newCustomer = new Customer({
    userId: savedAccount._id,
    username,
    email: cleanEmail,
    phone,
    // gender,
    // birthday,
    // address,
    // point: 0,
    // customerType: "new",
    status: "active",
  });

  const savedCustomer = await newCustomer.save();

  const token = jwt.sign(
    {
      id: savedAccount._id,
      role: savedAccount.role,
      customerId: savedCustomer._id,
    },
    process.env.JWT_SECRET || "JWT_SECRET_BACKUP_KEY",
    {
      expiresIn: "1d",
    },
  );

  return {
    token,
    userId: savedAccount._id,
    username: savedAccount.username,
    email: savedAccount.email,
  };
};

export const loginService = async (email, password) => {
  if (!email || !password) {
    throw new Error("Vui lòng nhập đầy đủ email và mật khẩu");
  }

  let user = await Auth.findOne({
    email: email.trim().toLowerCase(),
  });

  let isAuthCollection = true;

  if (!user) {
    const Users = (await import("../models/accout.modal.js")).default;

    user = await Users.findOne({
      email: email.trim().toLowerCase(),
    }).populate("roleSlugId");

    isAuthCollection = false;
  }

  if (!user) {
    throw new Error("Tài khoản không tồn tại");
  }

  const customerProfile = await Customer.findOne({
    userId: user._id,
  });

  let userRole = "customer";
  let finalRoleSlugIdData = null;

  if (isAuthCollection) {
    userRole =
      typeof user.role === "string"
        ? user.role
        : Array.isArray(user.role)
          ? user.role[0]
          : "customer";

    finalRoleSlugIdData = userRole;
  } else {
    userRole = user.roleSlugId?.roleSlug || "customer";
    finalRoleSlugIdData = user.roleSlugId;
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: userRole,
      customerId: customerProfile ? customerProfile._id : null,
    },
    process.env.JWT_SECRET || "JWT_SECRET_BACKUP_KEY",
    {
      expiresIn: "1d",
    },
  );
  return {
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: userRole,
      roleSlugId: finalRoleSlugIdData,
      customerProfile: customerProfile
        ? {
            customerId: customerProfile._id,
            userId: customerProfile.userId,
            username: customerProfile.username,
            email: customerProfile.email,
            phone: customerProfile.phone,
            birthday: customerProfile.birthday,
            gender: customerProfile.gender,
            address: customerProfile.address,
            point: customerProfile.point,
            customerType: customerProfile.customerType,
            status: customerProfile.status,
          }
        : null,
    },
  };
};
