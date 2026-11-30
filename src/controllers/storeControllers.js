import createHttpError from 'http-errors';
import { Product } from '../models/product.js';

export const getAllProducts = async (req, res) => {
  const {
    tag,
    search,
    perPage = 10,
    page = 1,
    sortBy = 'popularity',
    order = 'desc',
    minPrice,
    maxPrice,
    includeOutOfStock = false,
  } = req.query;
  const skip = (page - 1) * perPage;
  const productQuery = Product.find();

  if (tag) {
    productQuery.where('tag').equals(tag);
  }

  if (!includeOutOfStock) {
    productQuery.where('quantity').gt(0);
  }

  if (search?.trim()) {
    productQuery.where({
      $or: [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ],
    });
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    const priceFilter = {};
    if (minPrice !== undefined) priceFilter.$gte = minPrice;
    if (maxPrice !== undefined) priceFilter.$lte = maxPrice;
    productQuery.where('price').equals(priceFilter);
  }

  const sortDirection = order === 'asc' ? 1 : -1;
  const [totalProducts, products] = await Promise.all([
    productQuery.clone().countDocuments(),
    productQuery
      .sort({ [sortBy]: sortDirection })
      .skip(skip)
      .limit(perPage),
  ]);
  const totalPages = Math.ceil(totalProducts / perPage);

  res.status(200).json({
    products,
    totalPages,
    perPage,
    page,
    totalProducts,
  });
};

export const getProductById = async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findById(productId);

  if (!product) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  res.status(200).json(product);
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const deleteProduct = async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  res.status(200).json(product);
};

export const updateProduct = async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findByIdAndUpdate(productId, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  res.status(200).json(product);
};