import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 4000),
  mongoUri: process.env.MONGO_URI ?? 'mongodb://localhost:27017/yaatraexpress',
  bookingServiceUrl: process.env.BOOKING_SERVICE_URL ?? 'http://localhost:8080',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  adminEmail: process.env.ADMIN_EMAIL ?? 'admin@yaatraexpress.com',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'Admin@123',
  isProd: process.env.NODE_ENV === 'production',
};
