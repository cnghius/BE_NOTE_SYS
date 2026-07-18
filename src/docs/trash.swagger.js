/**
 * @swagger
 * /api/trash:
 *   get:
 *     tags:
 *       - Trash
 *     summary: Lấy danh sách thùng rác
 *     description: Trả về tất cả ghi chú và danh mục đã được chuyển vào thùng rác.
 *     responses:
 *       200:
 *         description: Lấy danh sách thành công
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Lấy danh sách thùng rác thành công
 *               data:
 *                 - _id: 688b8d7a1234567890123456
 *                   originalId: 688b8d7a1234567890123001
 *                   itemType: note
 *                   data:
 *                     title: Ghi chú học React
 *                     content: Nội dung ghi chú
 *                   createdAt: "2026-07-13T09:00:00.000Z"
 */
/**
 * @swagger
 * /api/trash/note/{id}:
 *   patch:
 *     tags:
 *       - Trash
 *     summary: Chuyển Note vào thùng rác
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của Note
 *     responses:
 *       200:
 *         description: Chuyển thành công
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Đã chuyển ghi chú vào thùng rác
 *               data:
 *                 _id: 688b8d7a1234567890123001
 *                 title: Học NodeJS
 *                 content: Middleware Express
 *       404:
 *         description: Không tìm thấy ghi chú
 */
/**
 * @swagger
 * /api/trash/category/{id}:
 *   patch:
 *     tags:
 *       - Trash
 *     summary: Chuyển Category vào thùng rác
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của Category
 *     responses:
 *       200:
 *         description: Chuyển thành công
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Đã chuyển danh mục vào thùng rác
 *               data:
 *                 _id: 688b8d7a1234567890123555
 *                 categoryName: Công việc
 *       404:
 *         description: Không tìm thấy danh mục
 */
/**
 * @swagger
 * /api/trash/{id}:
 *   delete:
 *     tags:
 *       - Trash
 *     summary: Xóa vĩnh viễn
 *     description: Xóa hoàn toàn dữ liệu khỏi thùng rác.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của dữ liệu trong Trash
 *     responses:
 *       200:
 *         description: Xóa thành công
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Xóa vĩnh viễn thành công
 *               data:
 *                 _id: 688b8d7a1234567890123456
 *                 itemType: note
 *       404:
 *         description: Không tìm thấy dữ liệu trong thùng rác
 */
/**
 * @swagger
 * /api/trash/restore/{id}:
 *   patch:
 *     summary: Khôi phục danh mục hoặc ghi chú từ thùng rác
 *     description: Chuyển đổi trạng thái `isDeleted` của bản ghi gốc về `false` và xóa bản ghi đó khỏi bộ sưu tập Thùng rác (Trash).
 *     tags:
 *       - Trash Management
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của bản ghi nằm trong bảng Thùng rác (Trash ID)
 *         example: 6a56091b1290655d41b10ce5
 *     responses:
 *       200:
 *         description: Khôi phục dữ liệu thành công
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
 *                   example: Khôi phục thành công
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       description: ID của bản ghi trash vừa bị xóa bỏ
 *                       example: 6a56091b1290655d41b10ce5
 *                     itemType:
 *                       type: string
 *                       enum: [Note, Category]
 *                       example: Category
 *                     originalId:
 *                       type: string
 *                       description: ID của bản ghi gốc được khôi phục
 *                       example: 6a5609161290655d41b10ce4
 *       400:
 *         description: Yêu cầu không hợp lệ hoặc không tìm thấy dữ liệu trong thùng rác
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Không tìm thấy dữ liệu cần khôi phục trong thùng rác
 *       500:
 *         description: Lỗi hệ thống phía Backend
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Lỗi kết nối cơ sở dữ liệu
 */
