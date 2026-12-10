import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 57,
  "slug": "sqlite-vec-search",
  "title": "sqlite-vec: เก็บเวกเตอร์ แล้วค้น k ใบที่ใกล้สุด",
  "language": "th",
  "slideCount": 35
};

export const topics: Topics = {
  topics: [
    { id: 'insert', section: 'เขียนเอกสารลงตาราง', title: 'เขียนเอกสารลงตาราง', components: ['embed ทั้งกอง', 'rowid', 'Float32Array', 'transaction'] },
    { id: 'search', section: 'ค้น k ใบที่ใกล้สุด', title: 'ค้น k ใบที่ใกล้สุด', components: ['embed คำถาม', 'MATCH + k', 'SELECT text, distance'] },
    { id: 'distance', section: 'distance: ตัวเลขที่บอกว่าใกล้แค่ไหน', title: 'distance: ตัวเลขที่บอกว่าใกล้แค่ไหน', components: ['metric ตอน CREATE', 'ตัวเลข distance', 'k ตัดรายการ'] },
  ],
};

// src/lessons/09-embeddings-rag/63-sqlite-vec-store-search.ts on the solutions branch, as it is.
const LESSON = "import Database from \"better-sqlite3\";\nimport * as sqliteVec from \"sqlite-vec\";\nimport { embed } from \"../../services/embedding.service.js\";\n\n/**\n * Lesson 63: sqlite-vec — store & search\n *\n * ขั้นตอน:\n * 1. embed ข้อความ → vector\n * 2. insert vector ลง vec0 table\n * 3. embed คำถาม\n * 4. KNN query หา k รายการที่ใกล้ที่สุด\n */\n\nconst docs = [\n  \"ฉันชอบกินพิซซ่าและพาสต้า\",\n  \"วันนี้ฝนตกหนักมาก\",\n  \"แมวกำลังนอนหลับบนโซฟา\",\n  \"ร้านอาหารอิตาเลียนเจ้านี้อร่อย\",\n];\n\nconst db = new Database(\"data/vectors.db\");\nsqliteVec.load(db);\n\ndb.exec(`\n  DROP TABLE IF EXISTS vec_chunks;\n  CREATE VIRTUAL TABLE vec_chunks USING vec0(\n    embedding float[1024],\n    source text,\n    category text,\n    +text text\n  );\n`);\n\nconst vectors = await embed(docs);\n\nconst insert = db.prepare(\n  \"INSERT INTO vec_chunks(rowid, embedding, source, category, text) VALUES (?, ?, ?, ?, ?)\",\n);\n\nconst insertAll = db.transaction(() => {\n  docs.forEach((text, index) => {\n    insert.run(\n      BigInt(index + 1),\n      new Float32Array(vectors[index]!),\n      \"demo\",\n      \"general\",\n      text,\n    );\n  });\n});\n\ninsertAll();\nconsole.log(\"inserted:\", docs.length);\n\nconst question = \"ชอบอาหารอะไร\";\nconst [queryVector] = await embed([question]);\n\nconst rows = db\n  .prepare(\n    `\n    SELECT rowid, text, distance\n    FROM vec_chunks\n    WHERE embedding MATCH ?\n      AND k = 3\n    ORDER BY distance\n  `,\n  )\n  .all(new Float32Array(queryVector!)) as Array<{\n  rowid: number;\n  text: string;\n  distance: number;\n}>;\n\nconsole.log(\"\\nquery:\", question);\nfor (const row of rows) {\n  console.log(row.distance.toFixed(4), row.text);\n}\n\ndb.close();\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

// The same file twice: one excerpt writes the rows, the other reads them back, each with its own run.
export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  write: ts(LESSON),
  knn: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (mistral-embed, sqlite-vec v0.1.9, SQLite 3.54.1). write and knn are two parts of
// the lesson's one run; noFloat32, rowidType, metric and kRows are from small scripts written for this Part
// (not in the repo), cut where a line is long and marked with "…".
export const outputs: Record<string, Block> = {
  write: text("inserted: 4"),
  knn: text("query: ชอบอาหารอะไร\n0.5683 ฉันชอบกินพิซซ่าและพาสต้า\n0.6247 ร้านอาหารอิตาเลียนเจ้านี้อร่อย\n0.6833 วันนี้ฝนตกหนักมาก"),
  noFloat32: text("บันทึกแบบ Float32Array: ผ่าน\nบันทึกแบบ number[]: RangeError\nToo many parameter values were provided\nค้นด้วย number[]: RangeError\nToo many parameter values were provided"),
  rowidType: text("plain table, typeof: [ { a: 1, t: 'real' }, { a: 2, t: 'integer' } ]\nrowid ด้วย Number: Only integers are allows …\nrowid ด้วย BigInt: ผ่าน\nแถวในตาราง: [ { rowid: 2, text: 'BigInt' } ]"),
  metric: text("distance 0.5683 | L2 0.5683 | 1-cos 0.1615 | cos 0.8385\ndistance 0.6247 | L2 0.6247 | 1-cos 0.1951 | cos 0.8049\n…\ndistance_metric=cosine → 0.1615, 0.1951, 0.2334"),
  kRows: text("query: วิธีซ่อมรถจักรยาน  (k = 3, ได้ 3 แถว)\ndistance 0.6640 | … | วันนี้ฝนตกหนักมาก\ndistance 0.7048 | … | ฉันชอบกินพิซซ่าและพาสต้า\ndistance 0.7085 | … | ร้านอาหารอิตาเลียนเจ้านี้อร่อย"),
};
