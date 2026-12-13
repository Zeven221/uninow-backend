import { Router } from 'express';
import { celebrate } from 'celebrate';
import { registerUser, loginUser, loginAdmin, logoutUser, refreshUserSession, requestResetEmail, resetPassword, getAdminMe } from '../controllers/authController.js';
import { registerUserSchema, loginUserSchema, requestResetEmailSchema, resetPasswordSchema } from '../validation/authValidation.js';
import { authenticate } from '../middleware/authenticate/authenticate.js';
import { requireAdmin } from '../middleware/authenticate/requireAdmin.js';

const router = Router();

router.post('/auth/register', celebrate(registerUserSchema), registerUser);
router.post('/auth/login', celebrate(loginUserSchema), loginUser);
router.post('/auth/admin/login', celebrate(loginUserSchema), loginAdmin);
router.post('/auth/logout', logoutUser);
router.post('/auth/refresh', refreshUserSession);
router.post(
  '/auth/request-reset-email',
  celebrate(requestResetEmailSchema),
  requestResetEmail)
  router.post(
  '/auth/reset-password',
  celebrate(resetPasswordSchema),
  resetPassword
);
router.get('/auth/admin/me', authenticate, requireAdmin, getAdminMe);

export default router;
