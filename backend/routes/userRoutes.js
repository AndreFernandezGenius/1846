import { Router } from 'express';
import { authRequired } from '../middleware/authMiddleware.js';
import { me, allUsers } from '../controllers/userController.js';

const router = Router();
router.get('/me', authRequired, me);

router.get('/', authRequired, allUsers);

export default router;
