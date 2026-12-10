import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 56,
  "slug": "sqlite-vec-setup",
  "title": "sqlite-vec: ฐานข้อมูลเก็บ vector",
  "language": "th",
  "slideCount": 23
};

export const topics: Topics = {
  topics: [
    { id: 'file', section: 'ไฟล์ใหม่: data/vectors.db', title: 'ไฟล์ใหม่: data/vectors.db', components: ['mkdirSync โฟลเดอร์ data/', 'new Database เปิดไฟล์', 'sqliteVec.load โหลด vec0'] },
    { id: 'table', section: 'ตาราง vec_chunks', title: 'ตาราง vec_chunks', components: ['embedding float[1024]', 'source/category ป้าย', '+text ข้อความแนบ'] },
  ],
};

// src/lessons/09-embeddings-rag/62-sqlite-vec-setup.ts on the solutions branch, as it is.
const LESSON = "import fs from \"node:fs\";\nimport Database from \"better-sqlite3\";\nimport * as sqliteVec from \"sqlite-vec\";\n\n/**\n * Lesson 62: sqlite-vec setup\n *\n * sqlite-vec = SQLite extension สำหรับเก็บ vector + KNN search\n *\n * หมายเหตุสำคัญ:\n * - Prisma ไม่จัดการ virtual table → ใช้ better-sqlite3 แยกไฟล์\n * - ไฟล์ DB ของ vector: data/vectors.db\n * - ไฟล์ DB ของ Expense (Prisma): prisma/dev.db\n */\n\nfs.mkdirSync(\"data\", { recursive: true });\n\nconst db = new Database(\"data/vectors.db\");\nsqliteVec.load(db);\n\nconst { sqlite_version, vec_version } = db\n  .prepare(\n    \"SELECT sqlite_version() AS sqlite_version, vec_version() AS vec_version\",\n  )\n  .get() as { sqlite_version: string; vec_version: string };\n\nconsole.log(\"sqlite:\", sqlite_version);\nconsole.log(\"sqlite-vec:\", vec_version);\n\n// สร้าง vec0 table\n// - embedding: vector 1024 มิติ (ตรงกับ mistral-embed)\n// - source/category: metadata ที่ใช้กรองใน WHERE ได้\n// - +text: auxiliary column เก็บข้อความเต็ม (ใช้ใน SELECT)\ndb.exec(`\n  DROP TABLE IF EXISTS vec_chunks;\n  CREATE VIRTUAL TABLE vec_chunks USING vec0(\n    embedding float[1024],\n    source text,\n    category text,\n    +text text\n  );\n`);\n\nconsole.log(\"\\nสร้างตาราง vec_chunks แล้ว\");\nconsole.log(db.pragma(\"table_info(vec_chunks)\"));\n\ndb.close();";
const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

// `open` and `create` are the same exact file, shown at different line ranges with their own real run.
export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  open: ts(LESSON),
  create: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (better-sqlite3 13.2.0, sqlite-vec 0.1.9). The noDir / wrongDim / rerunDrop
// outputs are from small scripts written for this Part (not in the repo); long outputs are cut with "…".
export const outputs: Record<string, Block> = {
  open: text("sqlite: 3.54.1\nsqlite-vec: v0.1.9\n…"),
  create: text("[\n  { cid: 0, name: 'rowid', type: '', notnull: 0, dflt_value: null, pk: 0 },\n  { cid: 1, name: 'embedding', … },\n  { cid: 2, name: 'source', … },\n  { cid: 3, name: 'category', … },\n  { cid: 4, name: 'text', … }\n]"),
  noDir: text("ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)\nopen: Cannot open database because\nthe directory does not exist"),
  wrongDim: text("ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)\nDimension mismatch for inserted vector\nExpected 1024 dimensions but received 8"),
  rerunDrop: text("ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)\nหลัง insert: 2 แถว\nหลังรัน setup ซ้ำ: 0 แถว"),
};
