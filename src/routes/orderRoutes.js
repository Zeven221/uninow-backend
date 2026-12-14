import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate/authenticate.js';
import { requireAdmin } from '../middleware/authenticate/requireAdmin.js';
import {
	createOrder,
	getAllOrdersForAdmin,
	getOrderByIdForAdmin,
	getOrders,
	updateOrder,
	updateOrderStatusForAdmin,
} from '../controllers/orderController.js';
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

// Admin routes
router.get('/orders/admin', requireAdmin, celebrate(getOrdersSchema), getAllOrdersForAdmin);
router.get('/orders/:orderId/admin', requireAdmin, getOrderByIdForAdmin);
router.patch('/orders/:orderId/admin', requireAdmin, celebrate(updateOrderSchema), updateOrderStatusForAdmin);

export default router;
