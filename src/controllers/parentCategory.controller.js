import {
  ParentCateGet,
  ParentCateCreate,
  ParentCateDelete,
  ParentCateUpdate,
} from "../services/parentCategory.service.js";

export const getAllParentCate = async (req, res) => {
  try {
    const cate = await ParentCateGet();
    res.status(200).json({ message: "Lấy toàn bộ thành công", data: cate });
  } catch (error) {
    res.status(400).json({ message: "Lấy thất bại", error: error.message });
  }
};

// 2. TẠO MỚI DANH MỤC TỔNG
export const createParentCate = async (req, res) => {
  try {
    const cate = await ParentCateCreate(req.body);
    return res
      .status(201)
      .json({ message: "Tạo danh mục tổng thành công", data: cate });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Tạo thất bại", error: error.message });
  }
};

// 3. CẬP NHẬT DANH MỤC TỔNG
export const updateParentCate = async (req, res) => {
  try {
    const { id } = req.params;
    const cate = await ParentCateUpdate(id, req.body);

    if (!cate) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy danh mục tổng để cập nhật" });
    }

    return res.status(200).json({ message: "Cập nhật thành công", data: cate });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Cập nhật thất bại", error: error.message });
  }
};

// 4. XÓA CỨNG DANH MỤC TỔNG (Xóa là mất luôn)
export const deleteParentCate = async (req, res) => {
  try {
    const { id } = req.params;
    const cate = await ParentCateDelete(id);

    return res
      .status(200)
      .json({ message: "Xóa danh mục tổng thành công", data: cate });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Xóa thất bại", error: error.message });
  }
};
