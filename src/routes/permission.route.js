import express from 'express'
import { createPermission, getAllPermission,deletePermisson,updatePermission } from '../controllers/permission.controller.js'
const router = express.Router()
router.get('/', getAllPermission)
router.post('/', createPermission)
router.put('/:id', updatePermission)
router.delete('/:id', deletePermisson)
export default router