/**
 * @swagger
 * tags:
 *   - name: Customer
 *     description: Quản lý thông tin và hồ sơ Khách hàng
 */

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Lay danh sach tat ca ho so khach hang
 *     tags:
 *       - Customer
 *     responses:
 *       200:
 *         description: Thanh cong
 *   post:
 *     summary: Tao moi mot ho so khach hang
 *     tags:
 *       - Customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "66679876fbaed87654321099"
 *               username:
 *                 type: string
 *                 example: "conghieu_customer"
 *               email:
 *                 type: string
 *                 example: "conghieu3910@gmail.com"
 *               phone:
 *                 type: string
 *                 example: "0988888888"
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *                 example: "male"
 *               birthday:
 *                 type: string
 *                 example: "2000-10-03"
 *               address:
 *                 type: string
 *                 example: "Thanh pho Ho Chi Minh"
 *     responses:
 *       201:
 *         description: Tao thanh cong
 */

/**
 * @swagger
 * /api/customers/{userId}:
 *   put:
 *     summary: Cap nhat ho so khach hang
 *     tags:
 *       - Customer
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "hieu_updated"
 *               phone:
 *                 type: string
 *                 example: "0911111111"
 *     responses:
 *       200:
 *         description: Cap nhat thanh cong
 *   delete:
 *     summary: Xoa ho so khach hang
 *     tags:
 *       - Customer
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xoa thanh cong
 */