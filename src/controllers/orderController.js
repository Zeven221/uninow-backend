import createHttpError from 'http-errors';
import { Order } from '../models/order.js';
import { Product } from '../models/product.js';
import { ORDER_STATUSES } from '../constant/orderStatus.js';

export const createOrder = async (req, res) => {
	const product = await Product.findById(req.body.productId);

	if (!product) {
		throw createHttpError(404, 'Товар не знайдено.');
	}

	const order = await Order.create({
		userId: req.user._id,
		productId: product._id,
		firstName: req.body.firstName,
		lastName: req.body.lastName,
		phoneNumber: req.body.phoneNumber,
		productTitle: product.title,
		price: product.price,
		miniPhoto: req.body.miniPhoto ?? null,
		status: ORDER_STATUSES.IN_PROCESS,
	});

	res.status(201).json(order);
};

export const updateOrder = async (req, res) => {
	const order = await Order.findOneAndUpdate(
		{ _id: req.params.orderId, userId: req.user._id },
		{ status: req.body.status },
		{ new: true, runValidators: true },
	);

	if (!order) {
		throw createHttpError(404, 'Замовлення не знайдено.');
	}

	res.status(200).json(order);
};

export const updateOrderStatusForAdmin = async (req, res) => {
	const order = await Order.findByIdAndUpdate(
		req.params.orderId,
		{ status: req.body.status },
		{ new: true, runValidators: true },
	).populate('userId', 'username email avatarImg').populate('productId', 'title imageUrl price description tags');

	if (!order) {
		throw createHttpError(404, 'Замовлення не знайдено.');
	}

	res.status(200).json(order);
};

export const getAllOrdersForAdmin = async (req, res) => {
	const query = {};
	const page = Number(req.query.page ?? 1);
	const perPage = Number(req.query.perPage ?? 10);
	const skip = (page - 1) * perPage;

	if (req.query.filter === 'complete') {
		query.status = ORDER_STATUSES.COMPLETED;
	} else if (req.query.filter === 'not-complete') {
		query.status = {
			$nin: [ORDER_STATUSES.IN_CANCEL, ORDER_STATUSES.COMPLETED],
		};
	}

	const [orders, totalOrders] = await Promise.all([
		Order.find(query)
			.populate('userId', 'username email avatarImg')
			.populate('productId', 'title imageUrl price')
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(perPage),
		Order.countDocuments(query),
	]);

	res.status(200).json({
		orders,
		page,
		perPage,
		totalOrders,
		totalPages: Math.ceil(totalOrders / perPage),
	});
};

export const getOrderByIdForAdmin = async (req, res) => {
	const order = await Order.findById(req.params.orderId)
		.populate('userId', 'username email avatarImg')
		.populate('productId', 'title imageUrl price description tags');

	if (!order) {
		throw createHttpError(404, 'Замовлення не знайдено.');
	}

	res.status(200).json(order);
};

export const getOrders = async (req, res) => {
	const query = { userId: req.user._id };
	const page = Number(req.query.page ?? 1);
	const perPage = Number(req.query.perPage ?? 10);
	const skip = (page - 1) * perPage;

	if (req.query.filter === 'complete') {
		query.status = ORDER_STATUSES.COMPLETED;
	} else if (req.query.filter === 'not-complete') {
		query.status = {
			$nin: [ORDER_STATUSES.IN_CANCEL, ORDER_STATUSES.COMPLETED],
		};
	}

	const [orders, totalOrders] = await Promise.all([
		Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(perPage),
		Order.countDocuments(query),
	]);

	res.status(200).json({
		orders,
		page,
		perPage,
		totalOrders,
		totalPages: Math.ceil(totalOrders / perPage),
	});
};
