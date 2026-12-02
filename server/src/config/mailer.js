import nodemailer from 'nodemailer';
import { env, isSmtpConfigured } from './env.js';

let transporter = null;

export function getMailTransporter() {
  if (!isSmtpConfigured()) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }

  return transporter;
}

export async function verifySmtpConnection() {
  const client = getMailTransporter();
  if (!client) {
    console.warn(
      '[SMTP] Credentials not configured. Emails will be logged instead of sent until SMTP_* env vars are set.'
    );
    return false;
  }

  try {
    await client.verify();
    console.log(`[SMTP] Connected to ${env.smtp.host}:${env.smtp.port}`);
    return true;
  } catch (err) {
    console.error('[SMTP] Connection verification failed:', err.message);
    return false;
  }
}
