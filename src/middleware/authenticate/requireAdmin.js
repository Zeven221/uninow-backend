import createHttpError from 'http-errors';

export const requireAdmin = (req, res, next) => {
  if (!req.user?.isAdmin) {
    throw createHttpError(403, 'Admin access required');
  }

  next();
};