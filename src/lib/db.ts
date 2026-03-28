// ============================================
// 資料庫連線設定
// ============================================

import { Pool } from 'pg';

// 從環境變數讀取資料庫連線資訊
const DATABASE_URL = process.env.DATABASE_URL || 
  'postgresql://postgres:postgres@localhost:5432/edu_pathfinder';

// 建立連線池
export const pool = new Pool({
  connectionString: DATABASE_URL,
  max: 20, // 最大連線數
  idleTimeoutMillis: 30000, // 閒置連線逾時
  connectionTimeoutMillis: 2000, // 連線逾時
});

// 測試連線
export async function testConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    return true;
  } catch (error) {
    console.error('Database connection error:', error);
    return false;
  }
}

// 查詢輔助函數
export async function query<T>(text: string, params?: unknown[]): Promise<T[]> {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result.rows;
  } finally {
    client.release();
  }
}

// 單一查詢輔助函數
export async function queryOne<T>(text: string, params?: unknown[]): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] || null;
}
