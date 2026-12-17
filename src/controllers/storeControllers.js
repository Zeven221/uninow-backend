import createHttpError from 'http-errors';
import { Product } from '../models/product.js';
import { Tag } from '../models/tag.js';
import { saveProductImage, deleteProductImage } from '../utils/saveFileToCloudinary.js';

const normalizeTagIds = (tags) => {
  if (Array.isArray(tags)) return [...new Set(tags)];
  return typeof tags === 'string'
    ? [...new Set(tags.split(',').map((tag) => tag.trim()).filter(Boolean))]
    : [];
};

const validateTags = async (tags) => {
  const tagIds = normalizeTagIds(tags);
  if (tagIds.length === 0) {
    throw createHttpError(400, 'Вкажіть хоча б один тег.');
  }

  const existingTags = await Tag.find({ _id: { $in: tagIds } }).select('_id');
  if (existingTags.length !== tagIds.length) {
    throw createHttpError(400, 'Один або кілька тегів не існують.');
  }

  return tagIds;
};

const escapeRegex = (value) => value.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');

export const getAllProducts = async (req, res) => {
  const {
    tag,
    tags,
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

  if (tags) {
    productQuery.where('tags').in(normalizeTagIds(tags));
  } else if (tag) {
    productQuery.where('tags').equals(tag);
  }

  if (!includeOutOfStock) {
    productQuery.where('quantity').gt(0);
  }

  if (search?.trim()) {
    const escapedSearch = escapeRegex(search);
    productQuery.where({
      $or: [
        { title: { $regex: escapedSearch, $options: 'i' } },
        { description: { $regex: escapedSearch, $options: 'i' } },
      ],
    });
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    const priceFilter = {};
    if (minPrice !== undefined) priceFilter.$gte = Number(minPrice);
    if (maxPrice !== undefined) priceFilter.$lte = Number(maxPrice);
    productQuery.where('price', priceFilter);
  }

  const sortDirection = order === 'asc' ? 1 : -1;
  const [totalProducts, products] = await Promise.all([
    productQuery.clone().countDocuments(),
    productQuery
      .sort({ [sortBy]: sortDirection })
      .skip(skip)
      .limit(perPage)
      .populate('tags'),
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
  const product = await Product.findById(productId).populate('tags');

  if (!product) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  res.status(200).json(product);
};

export const createProduct = async (req, res) => {
  const { title, description = '', tags, price, quantity = 0 } = req.body;
  const validatedTags = await validateTags(tags);

  const product = await Product.create({
    title,
    description,
    tags: validatedTags,
    price,
    quantity,
  });

  if (req.file?.buffer) {
    try {
      const result = await saveProductImage(req.file.buffer, product._id);
      if (result?.secure_url) {
        product.imageUrl = result.secure_url;
        await product.save();
      }
    } catch {
      await Product.findByIdAndDelete(product._id);
      throw createHttpError(502, 'Не вдалося завантажити зображення товару.');
    }
  }

  await product.populate('tags');
  res.status(201).json(product);
};

export const deleteProduct = async (req, res) => {
  const { productId } = req.params;
  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  await deleteProductImage(productId).catch(() => undefined);
  res.status(200).json(product);
};

export const updateProduct = async (req, res) => {
  const { productId } = req.params;
  const existingProduct = await Product.findById(productId);

  if (!existingProduct) {
    throw createHttpError(404, 'Товар не знайдено.');
  }

  const updateData = { ...req.body };

  if (updateData.tags) {
    updateData.tags = await validateTags(updateData.tags);
  }

  if (req.file?.buffer) {
    try {
      const result = await saveProductImage(req.file.buffer, productId);
      if (!result?.secure_url) {
        throw createHttpError(502, 'Не вдалося завантажити зображення товару.');
      }
      updateData.imageUrl = result.secure_url;
    } catch {
      throw createHttpError(502, 'Не вдалося завантажити зображення товару.');
    }
  }

  const product = await Product.findByIdAndUpdate(productId, updateData, {
    new: true,
    runValidators: true,
  }).populate('tags');

  res.status(200).json(product);
};