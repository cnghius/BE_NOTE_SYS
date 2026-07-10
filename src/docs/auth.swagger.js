/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Đăng ký tài khoản (Gộp tạo tài khoản và hồ sơ khách hàng)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *               - phone
 *               - birthday
 *               - address
 *             properties:
 *               username:
 *                 type: string
 *                 example: hieu123
 *               email:
 *                 type: string
 *                 example: hieu@gmail.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *               role:
 *                 type: string
 *                 enum: [admin, manager, customer]
 *                 default: customer
 *                 example: customer
 *                 description: "Vai trò/Quyền hạn của tài khoản trong hệ thống"
 *               phone:
 *                 type: string
 *                 example: "0988888888"
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *                 default: male
 *                 example: male
 *               birthday:
 *                 type: string
 *                 format: date
 *                 example: "2000-10-03"
 *               address:
 *                 type: string
 *                 example: "Thành phố Hồ Chí Minh, Việt Nam"
 *     responses:
 *       201:
 *         description: Đăng ký tài khoản và khởi tạo hồ sơ khách hàng thành công!
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc Email/Số điện thoại đã tồn tại
 *       500:
 *         description: Lỗi hệ thống Backend
 */
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Đăng nhập
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: hieu@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 */