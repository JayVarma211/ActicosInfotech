import path from 'node:path';

export const isCloudflareWorker =
  typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers';

// Bindings passed in by src/worker.js on Cloudflare. Null during local Node
// development, where process.env (loaded from server/.env) is used instead.
let runtimeBindings = null;

export function setRuntimeBindings(bindings) {
  runtimeBindings = bindings || null;
}

export function getRuntimeBindings() {
  return runtimeBindings;
}

function read(key, fallback) {
  const fromBinding = runtimeBindings ? runtimeBindings[key] : undefined;
  const fromProcess =
    typeof process !== 'undefined' && process.env ? process.env[key] : undefined;
  const value =
    fromBinding !== undefined && fromBinding !== null && fromBinding !== ''
      ? fromBinding
      : fromProcess;
  return value === undefined || value === null || value === '' ? fallback : value;
}

export const env = {
  get nodeEnv() {
    return read('NODE_ENV', 'development');
  },
  get port() {
    return Number(read('PORT', 5000));
  },
  get clientOrigin() {
    return read('CLIENT_ORIGIN', 'http://localhost:3000');
  },
  get databaseUrl() {
    return String(read('DATABASE_URL', '')).trim();
  },
  get sqlitePath() {
    const configured = String(read('SQLITE_PATH', './data/acticos.db'));
    // Only used by the local Node/SQLite adapter. Workers use the D1 binding.
    return path.isAbsolute(configured)
      ? configured
      : path.resolve(process.cwd(), configured);
  },
  get smtp() {
    return {
      host: String(read('SMTP_HOST', '')).trim(),
      port: Number(read('SMTP_PORT', 465)),
      secure: read('SMTP_SECURE', 'true') !== 'false',
      user: String(read('SMTP_USER', '')).trim(),
      pass: String(read('SMTP_PASS', '')).trim(),
    };
  },
  get mailFrom() {
    return read(
      'MAIL_FROM',
      'Acticos Infotech LLP <no-reply@acticosinfotech.com>'
    );
  },
  get ownerEmail() {
    return read('OWNER_EMAIL', 'hello@acticosinfotech.com');
  },
  get admin() {
    return {
      email: read('ADMIN_EMAIL', 'admin@acticosinfotech.com'),
      password: read('ADMIN_PASSWORD', 'Acticos@2026'),
      secret: read('ADMIN_SECRET', 'acticos-admin-secret-key-2026'),
    };
  },
};

export function isSmtpConfigured() {
  const smtp = env.smtp;
  return Boolean(smtp.host && smtp.user && smtp.pass);
}

export function getEmailBinding() {
  return runtimeBindings?.EMAIL || null;
}
