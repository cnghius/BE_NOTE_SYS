import express from "express"
import { createCustomer, deleteCustomer, getAllCustomers, updateCustomer } from "../controllers/customer.controller.js"
const router = express.Router()
router.get('/', getAllCustomers)
router.post('/', createCustomer)
router.put('/:id', updateCustomer)
router.delete('/:id', deleteCustomer)
// console.log('getAllCustomers', getAllCustomers);
// console.log('createCustomer',createCustomer);
// console.log('updateCustomer',updateCustomer);
// console.log('deleteCustomer',deleteCustomer);
export default router