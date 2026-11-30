import { model, Schema } from 'mongoose';
import { ORDER_STATUSES } from '../constant/orderStatus.js';

const orderSchema = new Schema(
	{
		userId: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		productId: {
			type: Schema.Types.ObjectId,
			ref: 'Product',
			required: true,
		},
		firstName: {
			type: String,
			required: true,
			trim: true,
		},
		lastName: {
			type: String,
			required: true,
			trim: true,
		},
		phoneNumber: {
			type: String,
			required: true,
			trim: true,
		},
		productTitle: {
			type: String,
			required: true,
			trim: true,
		},
		price: {
			type: Number,
			required: true,
			min: 0,
		},
		miniPhoto: {
			type: String,
			default: null,
		},
		status: {
			type: String,
			enum: Object.values(ORDER_STATUSES),
			default: ORDER_STATUSES.IN_PROCESS,
			required: true,
		},
	},
	{ timestamps: true },
);

export const Order = model('Order', orderSchema);

