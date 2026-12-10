import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-50.listings';

export const listings = {
  ...generated,
  // The same lesson file, shown with a different real output on each slide.
  lessonCreate: generated.lesson,
  lessonUpdate: generated.lesson,
  lessonSearch: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 50,
  slug: 'sqlite-vec-memory-store',
  title: 'memory ที่อยู่ถาวร ค้นด้วยความหมาย',
  language: 'th',
  slideCount: 37,
};

export const topics: Topics = {
  topics: [
    {
      id: 'two-tables',
      section: 'สองตารางคู่กัน',
      title: 'สองตารางคู่กัน',
      tagline: 'memory หนึ่งอันเก็บเป็นสองแถวที่เลขตรงกัน',
      components: ['memories', 'vec0', 'rowid', 'namespace'],
    },
    {
      id: 'put',
      section: 'put: เขียนข้อความและเวกเตอร์พร้อมกัน',
      title: 'put: เขียนข้อความและเวกเตอร์พร้อมกัน',
      tagline: 'สองการเขียนในจังหวะเดียว',
      components: ['embed', 'ON CONFLICT', 'DELETE + INSERT', 'transaction'],
    },
    {
      id: 'search',
      section: 'search: ค้นด้วยความหมายในชั้นของเรา',
      title: 'search: ค้นด้วยความหมายในชั้นของเรา',
      tagline: 'คำถามเป็นเวกเตอร์ แล้วขอ k บัตรที่ใกล้สุด',
      components: ['embed คำถาม', 'MATCH + k', 'namespace', 'JOIN', 'score'],
    },
  ],
};

const text = (value: string): Block => ({ lang: 'text', info: 'text', text: value });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): lesson 56 and src/probe/p50/*.
// A block from a probe is marked in its slide's notice; nothing here is typed by hand.
export const outputs: Record<string, Block> = {
  twoTables: text(
    `memories        id 1 2 3 4 · sqlite-user-1/memories ×3 · sqlite-user-2/memories ×1
memory_vectors  rowid 1 2 3 4 · dims 1024 · namespace ตรงกับ memories
จับคู่ได้ครบ: 4/4 แถว`,
  ),
  fileTables: text(
    `ตารางในไฟล์ data/memory.db: 9 ตาราง
  memories · memory_vectors · memory_vectors_chunks
  memory_vectors_info · memory_vectors_metadatachunks00 · memory_vectors_metadatatext00
  memory_vectors_rowids · memory_vectors_vector_chunks00 · sqlite_sequence
memories 4 แถว · memory_vectors 4 แถว — เปิดใหม่หลังปิดโปรเซส`,
  ),
  lessonUpdate: text(`หลังแก้ pref-drink: { memory: 'ผู้ใช้เลิกกาแฟแล้ว หันมาดื่มชาเขียว' }`),
  searchTop: text(
    `semantic search (sqlite-user-1):
- pref-food { memory: 'ผู้ใช้ชอบกินพิซซ่าและพาสต้า' } | score: 0.8409
- pref-drink { memory: 'ผู้ใช้ชอบดื่มกาแฟดำ' } | score: 0.8289`,
  ),
  lessonSearch: text(
    `semantic search (sqlite-user-1):
- pref-food { memory: 'ผู้ใช้ชอบกินพิซซ่าและพาสต้า' } | score: 0.8409
- pref-drink { memory: 'ผู้ใช้ชอบดื่มกาแฟดำ' } | score: 0.8289`,
  ),
  noLoad: text(`สร้างตาราง vec0 ไม่ได้: no such module: vec0`),
  upsertError: text(
    `UPSERT ไม่ผ่าน: UPSERT not implemented for virtual table "memory_vectors"
หลังลบแล้วใส่ใหม่: [ { rowid: 1, distance: 0 } ]`,
  ),
  noVector: text(
    `แถวใน memories: { n: 1 }
แถวใน memory_vectors: { n: 0 }
ผลค้นหา: []
…`,
  ),
  leak: text(
    `1) ไม่กรอง namespace เลย (k = 3):
  sqlite-user-2/memories  pref-food    distance 0.1461
  sqlite-user-1/memories  pref-food    distance 0.1591
  sqlite-user-1/memories  pref-drink   distance 0.1711
…`,
  ),
};
