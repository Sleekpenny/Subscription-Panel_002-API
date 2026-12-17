import express from 'express';
import { createUser, getUsers, updateUser, getUser, deleteUser } from '../controller/userController.js'
import authorized from '../middleware/authMiddleware.js'

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', authorized, getUser);
// router.post('/', createUser);
// router.put('/:id', updateUser);
// router.delete('/:id', deleteUser);

export default router 