/**
 * @swagger
 * components:
 *   schemas:
 *     ParentCategoryInput:
 *       type: object
 *       required:
 *         - nameParent
 *         - codeParent
 *       properties:
 *         nameParent:
 *           type: string
 *           example: "Danh mục mặc định"
 *         codeParent:
 *           type: string
 *           example: "DEFAULT_CODE"
 *         descriptionParent:
 *           type: string
 *           example: "Gốc rễ chứa toàn bộ các danh mục con"
 *
 *     ParentCategoryResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "64f1a2b3c4d5e6f7a8b9c000"
 *         nameParent:
 *           type: string
 *         codeParent:
 *           type: string
 *         descriptionParent:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/parent-categories:
 *   get:
 *     summary: Lấy toàn bộ danh mục tổng
 *     tags: [Parent Categories]
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ParentCategoryResponse'
 *       500:
 *         description: Lỗi máy chủ
 */

/**
 * @swagger
 * /api/parent-categories:
 *   post:
 *     summary: Tạo mới danh mục tổng
 *     tags: [Parent Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParentCategoryInput'
 *     responses:
 *       201:
 *         description: Tạo thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Tạo danh mục tổng thành công"
 *                 data:
 *                   $ref: '#/components/schemas/ParentCategoryResponse'
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc trùng codeParent
 */

/**
 * @swagger
 * /api/parent-categories/{id}:
 *   put:
 *     summary: Cập nhật danh mục tổng theo ID
 *     tags: [Parent Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của danh mục tổng cần chỉnh sửa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParentCategoryInput'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       400:
 *         description: Trùng mã danh mục hoặc dữ liệu sai định dạng
 */

/**
 * @swagger
 * /api/parent-categories/{id}:
 *   delete:
 *     summary: Xóa vĩnh viễn danh mục tổng
 *     tags: [Parent Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID danh mục tổng cần xóa hoàn toàn
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy danh mục tổng
 */
