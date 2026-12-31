import path from "node:path";
import { types, Pool } from "pg";

type Row = Record<string, any>;
export type Q = <T extends Row = Row>(text: string, params?: unknown[]) => Promise<T[]>;
type Driver = { q: Q; tx: <T>(fn: (q: Q) => Promise<T>) => Promise<T>; exec: (sql: string) => Promise<void>; end: () => Promise<void> };

// Keep DATE columns as plain "YYYY-MM-DD" text so time zones cannot shift them.
const DATE = 1082;
types.setTypeParser(DATE, (v) => v);

async function open(): Promise<Driver> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const pool = new Pool({ connectionString: url, max: 5, idleTimeoutMillis: 10_000, connectionTimeoutMillis: 10_000 });
    pool.on("error", (e) => console.error("database connection dropped:", e.message));
    return {
      q: async (t, p) => (await pool.query(t, p)).rows,
      tx: async (fn) => {
        const c = await pool.connect();
        try {
          await c.query("begin");
          const out = await fn(async (t, p) => (await c.query(t, p)).rows);
          await c.query("commit");
          return out;
        } catch (e) {
          await c.query("rollback").catch(() => {});
          throw e;
        } finally {
          c.release();
        }
      },
      exec: async (sql) => void (await pool.query(sql)),
      end: () => pool.end(),
    };
  }
  if (process.env.VERCEL || (process.env.NODE_ENV === "production" && !process.env.ALLOW_LOCAL_DB)) {
    throw new Error("DATABASE_URL is not set. Add your Postgres connection string.");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdirSync } = await import("node:fs");
  const dir = path.join(process.cwd(), ".data");
  mkdirSync(dir, { recursive: true });
  const lite = await PGlite.create(path.join(dir, "pg"), { parsers: { [DATE]: (v: string) => v } });
  const local: Driver = {
    q: async (t, p) => (await lite.query(t, p as any[])).rows as any,
    tx: (fn) => lite.transaction((t) => fn(async (s, p) => (await t.query(s, p as any[])).rows as any)),
    exec: async (sql) => void (await lite.exec(sql)),
    end: () => lite.close(),
  };
  // The local test database sets itself up, so "npm run dev" is enough.
  const { seed } = await import("./seed");
  await seed(local.q, local.exec);
  return local;
}

const g = globalThis as unknown as { __db?: Promise<Driver> };
export function db(): Promise<Driver> {
  g.__db ??= open().catch((e) => { g.__db = undefined; throw e; });
  return g.__db;
}
export const q: Q = async (t, p) => (await db()).q(t, p);
export const tx = async <T,>(fn: (q: Q) => Promise<T>) => (await db()).tx(fn);
