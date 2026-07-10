/**
 * @swagger
 * tags:
 *   - name: Roles
 *     description: Quản lý Role
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     RoleInput:
 *       type: object
 *       required:
 *         - roleName
 *         - roleSlug
 *       properties:
 *         roleName:
 *           type: string
 *           example: Quản lý khách hàng
 *         roleSlug:
 *           type: string
 *           example: manager
 *         permissions:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - read:customer
 *             - create:invoice
 *         status:
 *           type: string
 *           enum:
 *             - active
 *             - inactive
 *           example: active
 *
 *     RoleResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 68564d4b95fd648e2bb98c01
 *         roleName:
 *           type: string
 *           example: Quản lý khách hàng
 *         roleSlug:
 *           type: string
 *           example: manager
 *         permissions:
 *           type: array
 *           items:
 *             type: string
 *         status:
 *           type: string
 *           example: active
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/roles:
 *   get:
 *     summary: Lấy danh sách Role
 *     tags:
 *       - Roles
 *     responses:
 *       200:
 *         description: Lấy danh sách thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RoleResponse'
 *
 *   post:
 *     summary: Tạo mới Role
 *     tags:
 *       - Roles
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       201:
 *         description: Tạo thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoleResponse'
 *       400:
 *         description: Dữ liệu không hợp lệ
 */

/**
 * @swagger
 * /api/roles/{id}:
 *   get:
 *     summary: Lấy Role theo ID
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của Role
 *     responses:
 *       200:
 *         description: Thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoleResponse'
 *       404:
 *         description: Không tìm thấy Role
 *
 *   put:
 *     summary: Cập nhật Role
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoleResponse'
 *       404:
 *         description: Không tìm thấy Role
 *
 *   delete:
 *     summary: Xóa Role
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xóa thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Xóa Role thành công
 *       404:
 *         description: Không tìm thấy Role
 */