/**
 * Database helper — connects directly to Turso via @libsql/client.
 * 
 * Environment variables:
 *   TURSO_DATABASE_URL  — Turso remote sync URL (libsql://...)
 *   TURSO_AUTH_TOKEN    — Turso auth token
 * 
 * Falls back to team-db CLI if @libsql/client is not available
 * (for local development in the sandbox environment).
 */
import { createClient } from '@libsql/client';

// Determine if we should use the Turso client directly or the team-db CLI
const TURSO_URL = process.env.TURSO_DATABASE_URL || process.env.TEAM_DB_URL;
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN || process.env.TEAM_DB_AUTH_TOKEN;

let client = null;

function getClient() {
  if (!client && TURSO_URL && TURSO_TOKEN) {
    client = createClient({
      url: TURSO_URL,
      authToken: TURSO_TOKEN,
    });
  }
  return client;
}

/**
 * Execute a SQL query and return results.
 * Uses @libsql/client when available, falls back to team-db CLI.
 */
export async function query(sql) {
  const db = getClient();
  
  if (db) {
    try {
      const result = await db.execute(sql);
      // Convert rows to array of objects
      if (result.rows && result.rows.length > 0) {
        return result.rows.map(row => {
          const obj = {};
          result.columns.forEach((col, i) => {
            obj[col] = row[i];
          });
          return obj;
        });
      }
      return [];
    } catch (err) {
      console.error('Database query error:', err.message);
      throw new Error(`Database error: ${err.message}`);
    }
  }

  // Fallback to team-db CLI (for sandbox development)
  const { execSync } = await import('child_process');
  try {
    const sanitized = sql.trim().replace(/"/g, '\\"');
    if (!sanitized) return [];
    
    const stdout = execSync(`team-db "${sanitized}"`, {
      encoding: 'utf-8',
      timeout: 10000,
    });
    
    const trimmed = stdout.trim();
    if (!trimmed) return [];
    
    return JSON.parse(trimmed);
  } catch (err) {
    console.error('Database query error:', err.message);
    throw new Error(`Database error: ${err.message}`);
  }
}

/**
 * Execute a write operation (INSERT, UPDATE, DELETE).
 */
export async function execute(sql) {
  return query(sql);
}