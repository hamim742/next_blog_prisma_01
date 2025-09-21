import { Router } from 'express';
import { userController } from './user.controller';

const router = Router();

router.post('/create', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.userGetById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
export const userRouter = router;
