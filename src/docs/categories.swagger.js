/**
 * @swagger
 * components:
 *   schemas:
 *     CategoryInput:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "Công việc"
 *         color:
 *           type: string
 *           default: "#1677ff"
 *           example: "#ff4d4f"
 *         icon:
 *           type: string
 *           default: "folder"
 *           example: "book"
 *         parentId:
 *           type: string
 *           nullable: true
 *           default: null
 *           example: "64f1a2b3c4d5e6f7a8b9c000"
 *         status:
 *           type: string
 *           enum: [active, inactive]
 *           default: active
 *           example: "active"
 *         description:
 *           type: string
 *           default: ""
 *           example: "Các công việc cần làm trong tuần"
 *
 *     CategoryResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "64f1a2b3c4d5e6f7a8b9c0d2"
 *         name:
 *           type: string
 *         color:
 *           type: string
 *         icon:
 *           type: string
 *         parentId:
 *           type: string
 *           nullable: true
 *         status:
 *           type: string
 *         description:
 *           type: string
 *         isDeleted:
 *           type: boolean
 *         deletedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Lấy danh sách danh mục chưa xóa
 *     tags: [Categories]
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
 *                     $ref: '#/components/schemas/CategoryResponse'
 *       500:
 *         description: Lỗi hệ thống
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Tạo mới danh mục
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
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
 *                   example: "Tạo danh mục thành công"
 *                 data:
 *                   $ref: '#/components/schemas/CategoryResponse'
 *       400:
 *         description: Dữ liệu không hợp lệ
 */

/**
 * @swagger
 * /api/categories/{id}:
 *   put:
 *     summary: Cập nhật thông tin danh mục theo ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID danh mục cần cập nhật
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       400:
 *         description: Lỗi dữ liệu đầu vào
 */

/**
 * @swagger
 * /api/categories/delete/{id}:
 *   patch:
 *     summary: Xóa mềm danh mục (Chuyển vào thùng rác)
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID danh mục muốn đưa vào thùng rác
 *     responses:
 *       200:
 *         description: Đã đưa vào thùng rác thành công
 *       404:
 *         description: Không tìm thấy danh mục
 */

/**
 * @swagger
 * /api/categories/restore/{id}:
 *   patch:
 *     summary: Khôi phục danh mục (Discard từ thùng rác về trạng thái cũ)
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID danh mục cần khôi phục
 *     responses:
 *       200:
 *         description: Khôi phục danh mục thành công
 *       404:
 *         description: Không tìm thấy danh mục này trong thùng rác
 */
