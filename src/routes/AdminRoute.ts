import { Router } from 'express';
import { getAdminByIdAndPassword } from '../controllers/AdminController';

const router = Router();

router.post('/getAdminByIdAndPassword', getAdminByIdAndPassword);

export default router;