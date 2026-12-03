import path from 'node:path';
import { env, getRuntimeBindings } from './env.js';

let mode = 'sqlite';
let sqliteDb = null;
let pgPool = null;
let d1 = null;

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS demo_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    focus_area TEXT NOT NULL,
    preferred_date TEXT,
    preferred_time TEXT,
    full_name TEXT NOT NULL,
    work_email TEXT NOT NULL,
    company TEXT,
    phone TEXT,
    team_scope TEXT,
    notes TEXT,
    source TEXT DEFAULT 'book-a-demo',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS contact_inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    phone TEXT,
    service TEXT,
    message TEXT NOT NULL,
    source TEXT DEFAULT 'contact-page',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS career_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    portfolio_url TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    department TEXT NOT NULL,
    bio TEXT NOT NULL,
    photo TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS services_verticals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    index_label TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    metric_value TEXT,
    metric_label TEXT,
    cta_label TEXT,
    deliverables_json TEXT,
    image TEXT,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS seo_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    og_title TEXT,
    og_description TEXT,
    keywords TEXT,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS site_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slot_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    updated_at TEXT NOT NULL
  )`,
];

const PG_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS demo_bookings (
    id SERIAL PRIMARY KEY,
    focus_area TEXT NOT NULL,
    preferred_date TEXT,
    preferred_time TEXT,
    full_name TEXT NOT NULL,
    work_email TEXT NOT NULL,
    company TEXT,
    phone TEXT,
    team_scope TEXT,
    notes TEXT,
    source TEXT DEFAULT 'book-a-demo',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS contact_inquiries (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    phone TEXT,
    service TEXT,
    message TEXT NOT NULL,
    source TEXT DEFAULT 'contact-page',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS career_applications (
    id SERIAL PRIMARY KEY,
    role TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    portfolio_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS team_members (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    department TEXT NOT NULL,
    bio TEXT NOT NULL,
    photo TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS services_verticals (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    index_label TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    metric_value TEXT,
    metric_label TEXT,
    cta_label TEXT,
    deliverables_json TEXT,
    image TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS seo_settings (
    id SERIAL PRIMARY KEY,
    page_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    og_title TEXT,
    og_description TEXT,
    keywords TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS site_images (
    id SERIAL PRIMARY KEY,
    slot_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
];

export async function connectDatabase() {
  const bindings = getRuntimeBindings();

  // Cloudflare Workers: use the D1 binding and create tables if needed.
  if (bindings?.DB) {
    mode = 'd1';
    d1 = bindings.DB;
    for (const stmt of SCHEMA_STATEMENTS) {
      await d1.prepare(stmt).run();
    }
    console.log('[DB] Connected to Cloudflare D1 database.');
    return { mode };
  }

  if (env.databaseUrl) {
    mode = 'postgres';
    const { default: pg } = await import('pg');
    const { Pool } = pg;
    pgPool = new Pool({
      connectionString: env.databaseUrl,
      ssl: env.databaseUrl.includes('localhost')
        ? false
        : { rejectUnauthorized: false },
    });
    await pgPool.query('SELECT 1');
    for (const stmt of PG_SCHEMA_STATEMENTS) {
      await pgPool.query(stmt);
    }
    console.log('[DB] Connected to PostgreSQL database.');
    return { mode };
  }

  mode = 'sqlite';
  const [{ DatabaseSync }, fs] = await Promise.all([
    import('node:sqlite'),
    import('node:fs'),
  ]);
  const dir = path.dirname(env.sqlitePath);
  fs.mkdirSync(dir, { recursive: true });
  sqliteDb = new DatabaseSync(env.sqlitePath);
  sqliteDb.exec('PRAGMA journal_mode = WAL;');
  for (const stmt of SCHEMA_STATEMENTS) {
    sqliteDb.exec(stmt);
  }
  console.log(`[DB] Connected to SQLite database at ${env.sqlitePath}`);
  return { mode };
}

export function getDbMode() {
  return mode;
}

/**
 * Execute an INSERT query using `$1, $2, ...` placeholders and return the inserted row id.
 */
export async function insertRow(sqlPostgres, sqlSqlite, params) {
  if (mode === 'd1') {
    const result = await d1.prepare(sqlSqlite).bind(...params).run();
    return Number(result.meta.last_row_id);
  }
  if (mode === 'postgres') {
    const res = await pgPool.query(`${sqlPostgres} RETURNING id`, params);
    return res.rows[0]?.id;
  }
  const stmt = sqliteDb.prepare(sqlSqlite);
  const result = stmt.run(...params);
  return Number(result.lastInsertRowid);
}

/**
 * Execute a SELECT query and return all matching rows.
 */
export async function selectRows(sql, params = []) {
  if (mode === 'd1') {
    const result = await d1.prepare(sql).bind(...params).all();
    return result.results;
  }
  if (mode === 'postgres') {
    const res = await pgPool.query(sql, params);
    return res.rows;
  }
  const stmt = sqliteDb.prepare(sql);
  return stmt.all(...params);
}

/**
 * Execute an UPDATE or DELETE query and return affected row count.
 */
export async function executeQuery(sqlPostgres, sqlSqlite, params = []) {
  if (mode === 'd1') {
    const result = await d1.prepare(sqlSqlite).bind(...params).run();
    return Number(result.meta.changes ?? 0);
  }
  if (mode === 'postgres') {
    const res = await pgPool.query(sqlPostgres, params);
    return res.rowCount ?? 0;
  }
  const stmt = sqliteDb.prepare(sqlSqlite);
  const result = stmt.run(...params);
  return Number(result.changes ?? 0);
}

export async function closeDatabase() {
  if (pgPool) {
    await pgPool.end();
    pgPool = null;
  }
  if (sqliteDb) {
    sqliteDb.close();
    sqliteDb = null;
  }
  d1 = null;
}
