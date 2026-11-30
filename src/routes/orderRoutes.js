import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate/authenticate.js';
import { createOrder, getOrders, updateOrder } from '../controllers/orderController.js';
import {
	createOrderSchema,
	getOrdersSchema,
	updateOrderSchema,
} from '../validation/orderValidation.js';

const router = Router();

router.use('/orders', authenticate);
router.post('/orders', celebrate(createOrderSchema), createOrder);
router.get('/orders', celebrate(getOrdersSchema), getOrders);
router.patch('/orders/:orderId', celebrate(updateOrderSchema), updateOrder);

export default router;
