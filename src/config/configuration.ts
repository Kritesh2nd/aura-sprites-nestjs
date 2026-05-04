import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
}));

export const dbConfig = registerAs('database', () => ({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || '',
  name: process.env.DB_NAME || 'aura_db',
}));

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'fallback_dev_secret',
  expiration: process.env.JWT_EXPIRATION || '1d',
}));

export const adminConfig = registerAs('admin', () => ({
  name: process.env.ADMIN_NAME || 'Admin',
  title: process.env.ADMIN_TITLE || 'Administrator',
  email: process.env.ADMIN_EMAIL || 'admin@auraspirits.com',
  phone: process.env.ADMIN_PHONE || '',
  initials: process.env.ADMIN_INITIALS || 'AD',
  role: process.env.ADMIN_ROLE || 'Super Admin',
  timezone: process.env.ADMIN_TIMEZONE || 'UTC',
  password: process.env.ADMIN_PASSWORD || 'changeme',
}));
