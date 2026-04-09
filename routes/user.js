import express from 'express';
import * as userRoute from "../controllers/userController.js"

const router = express.Router();

router.post('/', userRoute.createUser)
router.get('/', userRoute.findusers)

router.get('/:id', userRoute.findUserId)
router.delete('/:id', userRoute.deleteUser)
router.put('/:id', userRoute.updateUser)

export default router;