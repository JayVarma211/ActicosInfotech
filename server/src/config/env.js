import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..', '..');

dotenv.config({ path: path.join(serverRoot, '.env') });

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL?.trim() || '',
  sqlitePath: path.resolve(
    serverRoot,
    process.env.SQLITE_PATH || './data/acticos.db'
  ),
  smtp: {
    host: process.env.SMTP_HOST?.trim() || '',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    user: process.env.SMTP_USER?.trim() || '',
    pass: process.env.SMTP_PASS?.trim() || '',
  },
  mailFrom:
    process.env.MAIL_FROM?.trim() ||
    'Acticos Infotech LLP <no-reply@acticosinfotech.com>',
  ownerEmail: process.env.OWNER_EMAIL?.trim() || 'hello@acticosinfotech.com',
  admin: {
    email: process.env.ADMIN_EMAIL?.trim() || 'admin@acticosinfotech.com',
    password: process.env.ADMIN_PASSWORD?.trim() || 'Acticos@2026',
    secret: process.env.ADMIN_SECRET?.trim() || 'acticos-admin-secret-key-2026',
  },
};

export function isSmtpConfigured() {
  return Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);
}
