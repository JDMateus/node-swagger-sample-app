import Database from 'better-sqlite3';
import { config } from '#config/env';
import fs from 'node:fs';
import path from 'node:path';

const dbDir = path.dirname(config.DB_PATH);
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(config.DB_PATH);

export default db;
