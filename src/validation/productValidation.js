import {Joi, Segments} from 'celebrate';
import {isValidObjectId} from 'mongoose';
const productIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message('Invalid id format') : value;
};
export const productId = {
  [Segments.PARAMS]: Joi.object({
    productId: Joi.string().custom(productIdValidator).required()
  })
} ;
export const getAllProductSchema = {
  [Segments.QUERY]: Joi.object({
    perPage: Joi.number().integer().min(5).max(20).default(10),
    page: Joi.number().min(1).default(1),
    tag: Joi.string().custom(productIdValidator),
    tags: Joi.alternatives().try(
      Joi.string().custom(productIdValidator),
      Joi.array().items(Joi.string().custom(productIdValidator)).min(1)
    ),
    search: Joi.string().trim().allow(''),
    sortBy: Joi.string()
      .valid('price', 'popularity', 'createdAt')
      .default('popularity'),
    order: Joi.string()
      .valid('asc', 'desc')
      .default('desc'),
    minPrice: Joi.number().min(0),
    maxPrice: Joi.number().min(Joi.ref('minPrice')),
    includeOutOfStock: Joi.boolean().default(false),
  })
};
export const ProductIdSchema = {
  ...productId
};
export const createProductSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1).required(),
    description: Joi.string().trim().allow(''),
    tags: Joi.alternatives()
      .try(
        Joi.array().items(Joi.string().custom(productIdValidator)).min(1).unique(),
        Joi.string().trim().min(1),
      )
      .required(),
    price: Joi.number().min(0).required(),
    quantity: Joi.number().integer().min(0).default(0),
  })
};
export const updateProductSchema = {
  ...productId,
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1),
    description: Joi.string().trim().allow(''),
    tags: Joi.alternatives().try(
      Joi.array().items(Joi.string().custom(productIdValidator)).min(1).unique(),
      Joi.string().trim().min(1),
    ),
    price: Joi.number().min(0),
    quantity: Joi.number().integer().min(0)
  }).min(1)
};