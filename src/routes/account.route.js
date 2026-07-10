import express from 'express'
import { getAllAccount,createAccount,deleteAccount,updateAccount } from '../controllers/account.controller.js'
const router = express.Router()
router.get('/', getAllAccount)
router.post('/', createAccount)
router.put('/:id', updateAccount)
router.delete('/:id', deleteAccount)
export default router
