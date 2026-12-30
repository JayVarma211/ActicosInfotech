import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const moduleDir = (() => {
  // `import.meta.url` is undefined inside the Cloudflare Workers bundle.
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
})();
const serverRoot = path.resolve(moduleDir, '..', '..');
const projectRoot = path.resolve(serverRoot, '..');

// Load the server's own env first, then the Neon-managed env at the repo root.
// dotenv never overwrites an existing value, so server/.env keeps precedence.
// On Cloudflare Workers these files do not exist; bindings come from the
// runtime instead, and dotenv silently skips missing files.
dotenv.config({ path: path.join(serverRoot, '.env') });
dotenv.config({ path: path.join(projectRoot, '.env.local') });
dotenv.config({ path: path.join(projectRoot, '.env') });

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL?.trim() || '',
  realtimeUrl: process.env.NEON_REALTIME_URL?.trim() || '',
  realtimeSecret: process.env.NEON_REALTIME_SECRET?.trim() || '',
  storage: {
    endpoint: process.env.AWS_ENDPOINT_URL_S3?.trim() || '',
    region: process.env.AWS_REGION?.trim() || 'us-east-2',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID?.trim() || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY?.trim() || '',
    bucket: process.env.NEON_STORAGE_BUCKET?.trim() || 'uploads',
  },
  smtp: {
    host: process.env.SMTP_HOST?.trim() || '',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    user: process.env.SMTP_USER?.trim() || '',
    pass: process.env.SMTP_PASS?.trim() || '',
  },
  mailFrom:
    process.env.MAIL_FROM?.trim() ||
    'Acticos Infotech <no-reply@acticosinfotech.com>',
  ownerEmail: process.env.OWNER_EMAIL?.trim() || 'sales@acticosinfotech.com',
  admin: {
    email: process.env.ADMIN_EMAIL?.trim() || 'infotech@acticos.com',
    password: process.env.ADMIN_PASSWORD?.trim() || 'Acticos@2026',
    secret: process.env.ADMIN_SECRET?.trim() || 'acticos-admin-secret-key-2026',
  },
};

export function isSmtpConfigured() {
  const smtp = env.smtp;
  return Boolean(smtp.host && smtp.user && smtp.pass);
}

// Cloudflare Workers inject bindings (such as EMAIL) at request time rather
// than through process.env. The worker entrypoint hands them to us here.
let runtimeBindings = null;

export function setRuntimeBindings(bindings) {
  runtimeBindings = bindings || null;
}

export function getEmailBinding() {
  return runtimeBindings?.EMAIL || null;
}

export function getDbBinding() {
  return runtimeBindings?.DB || null;
}
