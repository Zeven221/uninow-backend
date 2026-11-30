
import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate/authenticate.js';
import {
  addProductToCart,
  getUserCart,
  removeProductFromCart,
  updateUserAvatar,
  updateUsername,
} from '../controllers/userController.js';
import { upload } from '../middleware/multer/multer.js';
import { updateUsernameSchema } from '../validation/authValidation.js';
import { ProductIdSchema } from '../validation/productValidation.js';

const router = Router();

router.get('/users/me/cart', authenticate, getUserCart);

router.post(
  '/users/me/cart/:productId',
  authenticate,
  celebrate(ProductIdSchema),
  addProductToCart,
);

router.delete(
  '/users/me/cart/:productId',
  authenticate,
  celebrate(ProductIdSchema),
  removeProductFromCart,
);

router.patch(
  '/users/me/username',
  authenticate,
  celebrate(updateUsernameSchema),
  updateUsername,
);

router.patch(
  '/users/me/avatar',
  authenticate,
  upload.single('avatar'),
  updateUserAvatar,
);

export default router;