import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';
import { ORDER_STATUSES } from '../constant/orderStatus.js';

const objectId = (value, helpers) =>
	isValidObjectId(value) ? value : helpers.message('Invalid id format');

export const createOrderSchema = {
	[Segments.BODY]: Joi.object({
		products: Joi.array().items(Joi.string().custom(objectId)).min(1).max(100).unique(),
		productId: Joi.string().custom(objectId),
		firstName: Joi.string().trim().min(1).max(60).required(),
		lastName: Joi.string().trim().min(1).max(60).required(),
		phoneNumber: Joi.string().trim().min(7).max(20).required(),
	}).xor('products', 'productId'),
};

export const updateOrderSchema = {
	[Segments.PARAMS]: Joi.object({
		orderId: Joi.string().custom(objectId).required(),
	}),
	[Segments.BODY]: Joi.object({
		status: Joi.string().valid(...Object.values(ORDER_STATUSES)).required(),
	}),
};

export const getOrdersSchema = {
	[Segments.QUERY]: Joi.object({
		filter: Joi.string().valid('not-complete', 'complete'),
		page: Joi.number().integer().min(1).default(1),
		perPage: Joi.number().integer().min(1).max(100).default(10),
	}),
};
