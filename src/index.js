import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { connectMongoDB } from './database/connectMongoDB.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/storeRoutes.js';
import tagRoutes from './routes/tagRoutes.js';
import { errorHandler } from './middleware/errorHandler/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler/notFoundHandler.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL ?? 'http://localhost:3000',
    credentials: true,
  }),
);

app.use(authRoutes);
app.use(productRoutes);
app.use(tagRoutes);
app.use(userRoutes);
app.use(orderRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();
app.listen(PORT, () => {
  console.log(`Сервер успішно запустився на порту ${PORT}.`);
});