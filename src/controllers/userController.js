import createHttpError from 'http-errors';
import { User } from '../models/user.js';
import { Product } from '../models/product.js';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const updateUserAvatar = async (req, res) => {
  const { file, user } = req;

  if (!file?.buffer) {
    throw createHttpError(400, 'No file');
  }

  if (!user?._id) {
    throw createHttpError(401, 'Unauthorized');
  }

  const result = await saveFileToCloudinary(file.buffer, user._id);

  if (!result?.secure_url) {
    throw createHttpError(502, 'Avatar upload failed');
  }

  const updatedUser = await User.findByIdAndUpdate(
    user._id,
    { avatarImg: result.secure_url },
    { returnDocument: 'after', runValidators: true },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ avatarImg: updatedUser.avatarImg });
};

export const updateUsername = async (req, res) => {
  const { user } = req;
  const username = req.body.username.trim();

  const updatedUser = await User.findByIdAndUpdate(
    user._id,
    { username },
    { returnDocument: 'after', runValidators: true },
  );

  if (!updatedUser) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ username: updatedUser.username });
};

export const getUserCart = async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart');

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ cart: user.cart });
};

export const addProductToCart = async (req, res) => {
  const product = await Product.findById(req.params.productId);

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { cart: product._id } },
    { new: true },
  ).populate('cart');

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ cart: user.cart });
};

export const removeProductFromCart = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $pull: { cart: req.params.productId } },
    { new: true },
  ).populate('cart');

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  res.status(200).json({ cart: user.cart });
};
