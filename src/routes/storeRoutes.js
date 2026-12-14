import { Router } from 'express';
import * as storeController from '../controllers/storeControllers.js';
import * as validationSchema from '../validation/productValidation.js';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate/authenticate.js';
import { requireAdmin } from '../middleware/authenticate/requireAdmin.js';
import { upload } from '../middleware/multer/multer.js';

const router = Router();

router.get('/products', celebrate(validationSchema.getAllProductSchema), storeController.getAllProducts);
router.get('/products/:productId', celebrate(validationSchema.ProductIdSchema), storeController.getProductById);
router.post('/products', authenticate, requireAdmin, upload.single('image'), celebrate(validationSchema.createProductSchema), storeController.createProduct);
router.delete('/products/:productId', authenticate, requireAdmin, celebrate(validationSchema.ProductIdSchema), storeController.deleteProduct);
router.patch('/products/:productId', authenticate, requireAdmin, upload.single('image'), celebrate(validationSchema.updateProductSchema), storeController.updateProduct);

export default router;