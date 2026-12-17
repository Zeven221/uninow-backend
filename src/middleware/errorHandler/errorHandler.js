import { HttpError } from 'http-errors';

export const errorHandler = (err, req, res, next) => {
    if (err?.joi?.details) {
        const details = err.joi.details.map((detail) => detail.message);
        return res.status(400).json({
            message: 'Validation failed',
            details,
        });
    }

    if (err instanceof HttpError) {
        return res.status(err.status).json({
            message: err.message,
        });
    }

    if (err?.name === 'MulterError') {
        const message = err.code === 'LIMIT_FILE_SIZE'
            ? 'Розмір зображення не може перевищувати 2 МБ.'
            : 'Помилка завантаження файлу.';
        return res.status(400).json({ message });
    }

    if (typeof err?.message === 'string' && err.message.includes('Invalid file type')) {
        return res.status(400).json({ message: err.message });
    }

    res.status(500).json({
        message: err.message,
    });
};