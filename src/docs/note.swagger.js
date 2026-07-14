/**
 * @swagger
 * components:
 *   schemas:
 *     NoteInput:
 *       type: object
 *       required:
 *         - title
 *         - categoryId
 *         - content
 *       properties:
 *         title:
 *           type: string
 *           example: "Học tập NodeJS"
 *         categoryId:
 *           type: string
 *           example: "64f1a2b3c4d5e6f7a8b9c000"
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           default: medium
 *         status:
 *           type: string
 *           enum: [active, archived]
 *           default: active
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example: ["backend", "javascript"]
 *         reminder:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           example: "2026-07-20T18:00:00.000Z"
 *         content:
 *           type: string
 *           example: "Hoàn thiện hệ thống Ghi chú"
 *         pinned:
 *           type: boolean
 *           default: false
 *
 *     NoteResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *         categoryId:
 *           type: string
 *         priority:
 *           type: string
 *         status:
 *           type: string
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *         reminder:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         content:
 *           type: string
 *         pinned:
 *           type: boolean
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
 * /api/notes:
 *   get:
 *     summary: Lấy danh sách ghi chú chưa xóa
 *     tags: [Notes]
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
 *                     $ref: '#/components/schemas/NoteResponse'
 *       500:
 *         description: Lỗi hệ thống
 */

/**
 * @swagger
 * /api/notes:
 *   post:
 *     summary: Tạo mới một ghi chú
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NoteInput'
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
 *                   example: "Tạo thành công"
 *                 data:
 *                   $ref: '#/components/schemas/NoteResponse'
 *       400:
 *         description: Dữ liệu gửi lên không hợp lệ
 */

/**
 * @swagger
 * /api/notes/{id}:
 *   put:
 *     summary: Cập nhật ghi chú theo ID
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID ghi chú cần sửa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NoteInput'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       400:
 *         description: Lỗi cập nhật dữ liệu
 */

/**
 * @swagger
 * /api/notes/delete/{id}:
 *   patch:
 *     summary: Xóa mềm ghi chú (Chuyển vào thùng rác)
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID ghi chú cần đưa vào thùng rác
 *     responses:
 *       200:
 *         description: Đã chuyển vào thùng rác
 *       404:
 *         description: Không tìm thấy ghi chú
 */

/**
 * @swagger
 * /api/notes/restore/{id}:
 *   patch:
 *     summary: Khôi phục ghi chú từ thùng rác
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID ghi chú cần khôi phục
 *     responses:
 *       200:
 *         description: Khôi phục thành công
 *       404:
 *         description: Không tìm thấy trong thùng rác
 */
