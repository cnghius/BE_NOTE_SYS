/**
 * @swagger
 * tags:
 *   - name: Account
 *     description: Quản lý tài khoản nhân viên
 */

/**
 * @swagger
 * /api/account:
 *   post:
 *     summary: Tạo tài khoản nhân viên
 *     tags:
 *       - Account
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - username
 *               - email
 *               - password
 *               - roleSlugId
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Trần Hải Đăng
 *               username:
 *                 type: string
 *                 example: ceo_dang
 *               email:
 *                 type: string
 *                 format: email
 *                 example: dang.th@company.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: DefaultPassword123@
 *               roleSlugId:
 *                 type: string
 *                 example: Giám đốc điều hành
 *     responses:
 *       201:
 *         description: Tạo tài khoản thành công.
 *       400:
 *         description: Username hoặc Email đã tồn tại.
 *       500:
 *         description: Lỗi hệ thống.
 *
 *   get:
 *     summary: Lấy danh sách tài khoản
 *     tags:
 *       - Account
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách tài khoản.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: 686b8e34c4f1f7c19e21a111
 *                   fullName:
 *                     type: string
 *                     example: Trần Hải Đăng
 *                   username:
 *                     type: string
 *                     example: ceo_dang
 *                   email:
 *                     type: string
 *                     example: dang.th@company.com
 *                   phone:
 *                     type: string
 *                     example: 0901234567
 *                   role:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example:
 *                       - admin
 *                       - manager
 *                   roleSlugId:
 *                     type: string
 *                     example: Giám đốc điều hành
 *                   status:
 *                     type: string
 *                     example: active
 *       500:
 *         description: Lỗi hệ thống.
 */

/**
 * @swagger
 * /api/account/{id}:
 *   get:
 *     summary: Lấy thông tin tài khoản theo ID
 *     tags:
 *       - Account
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 686b8e34c4f1f7c19e21a111
 *     responses:
 *       200:
 *         description: Thành công.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 fullName:
 *                   type: string
 *                 username:
 *                   type: string
 *                 email:
 *                   type: string
 *                 phone:
 *                   type: string
 *                 role:
 *                   type: array
 *                   items:
 *                     type: string
 *                 roleSlugId:
 *                   type: string
 *                 status:
 *                   type: string
 *       404:
 *         description: Không tìm thấy tài khoản.
 *       500:
 *         description: Lỗi hệ thống.
 *
 *   put:
 *     summary: Cập nhật tài khoản
 *     tags:
 *       - Account
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 686b8e34c4f1f7c19e21a111
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Trần Hải Đăng
 *               username:
 *                 type: string
 *                 example: ceo_dang
 *               email:
 *                 type: string
 *                 example: dang.th@company.com
 *               password:
 *                 type: string
 *                 example: NewPassword123@
 *               phone:
 *                 type: string
 *                 example: 0901234567
 *               roleSlugId:
 *                 type: string
 *                 example: Giám đốc điều hành
 *               status:
 *                 type: string
 *                 enum:
 *                   - active
 *                   - inactive
 *                 example: active
 *     responses:
 *       200:
 *         description: Cập nhật thành công.
 *       400:
 *         description: Dữ liệu không hợp lệ.
 *       404:
 *         description: Không tìm thấy tài khoản.
 *       500:
 *         description: Lỗi hệ thống.
 *
 *   delete:
 *     summary: Xóa tài khoản
 *     tags:
 *       - Account
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 686b8e34c4f1f7c19e21a111
 *     responses:
 *       200:
 *         description: Xóa tài khoản thành công.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Xóa tài khoản thành công.
 *       404:
 *         description: Không tìm thấy tài khoản.
 *       500:
 *         description: Lỗi hệ thống.
 */