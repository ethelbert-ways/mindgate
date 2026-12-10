import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForMindGate = globalThis as typeof globalThis & { mindGatePool?: Pool }

export const pool = globalForMindGate.mindGatePool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
})

if (process.env.NODE_ENV !== 'production') globalForMindGate.mindGatePool = pool

export const db = drizzle(pool, { schema })
