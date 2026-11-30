import mongoose from 'mongoose';
import 'dotenv/config';

export async function connectMongoDB() {
  const DATABASE_URL = process.env.DATABASE_URL;

  if (!DATABASE_URL) {
    console.log('Не задана змінна DATABASE_URL.');
    process.exit(1);
  }

  try {
    await mongoose.connect(DATABASE_URL);
    console.log('Сервер успішно підключився до бази даних.');
  } catch (error) {
    console.log('Помилка з’єднання з базою даних:', error.message);
    process.exit(1);
  }
}