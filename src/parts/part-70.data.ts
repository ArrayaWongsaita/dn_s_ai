import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 70,
  "slug": "document-loaders",
  "title": "โหลดเอกสารทั้งโฟลเดอร์เป็น chunk",
  "language": "th",
  "slideCount": 31
};

export const topics: Topics = {
  topics: [
    { id: 'load', section: 'อ่านรายชื่อไฟล์ในโฟลเดอร์', title: 'อ่านรายชื่อไฟล์ในโฟลเดอร์', components: ['readdirSync', 'filter', 'sort'] },
    { id: 'chunk', section: 'ตัดแต่ละไฟล์เป็น chunk', title: 'ตัดแต่ละไฟล์เป็น chunk', components: ['readFileSync', 'chunkText', 'flatMap'] },
    { id: 'ids', section: 'นับ id ให้ทั้งกอง', title: 'นับ id ให้ทั้งกอง', components: ['index', 'id: index + 1', 'rowid'] },
  ],
};

// src/lessons/12-rag-advanced/76-document-loaders.ts and src/services/chunking.service.ts
// on the solutions branch, as they are. The other listings are scripts written for this Part.
const LESSON = "import fs from \"node:fs\";\nimport path from \"node:path\";\nimport { chunkText } from \"../../services/chunking.service.js\";\n\n/**\n * Lesson 76: Document loaders + chunking\n *\n * โหลดไฟล์ .md/.txt จาก data/docs แล้วแบ่งเป็น chunk\n * ในการใช้งานจริงอาจเพิ่ม PDF/CSV/HTML loader\n * (เช่น pdf-parse หรือ @langchain/classic document loaders)\n *\n * ทุก chunk ต้องมี metadata: source, id\n */\n\nconst docsDir = \"data/docs\"; // มีไฟล์นโยบาย .md ตัวอย่างอยู่แล้ว 3 ไฟล์\n\n// 1) load: อ่านทุกไฟล์ .md / .txt ในโฟลเดอร์\nconst files = fs\n  .readdirSync(docsDir)\n  .filter((name) => /\\.(md|txt)$/.test(name))\n  .sort();\n\n// 2) chunk: แบ่งแต่ละไฟล์ แล้วให้ id ต่อเนื่องทั้งชุด (source = ชื่อไฟล์)\nconst allChunks = files\n  .flatMap((name) =>\n    chunkText(fs.readFileSync(path.join(docsDir, name), \"utf8\"), name),\n  )\n  .map((chunk, index) => ({ ...chunk, id: index + 1 }));\n\nconsole.log(\"โหลดไฟล์:\", files.length);\nconsole.log(\"chunks ทั้งหมด:\", allChunks.length);\n\nfor (const chunk of allChunks) {\n  console.log(`\\n[${chunk.id}] ${chunk.source}`);\n  console.log(chunk.text);\n}\n";
const SERVICE = "export type TextChunk = {\n  id: number;\n  text: string;\n  source: string;\n};\n\n/**\n * แบ่งเอกสารเป็น chunk ตามบรรทัด โดยพยายามไม่ตัดกลางประโยค\n * เก็บบรรทัดสุดท้ายของ chunk ก่อนหน้าเป็น overlap 1 บรรทัด\n */\nexport function chunkText(\n  text: string,\n  source: string,\n  size = 140,\n): TextChunk[] {\n  const lines = text\n    .split(\"\\n\")\n    .map((line) => line.trim())\n    .filter(Boolean);\n\n  const pieces: string[] = [];\n  let buffer: string[] = [];\n\n  for (const line of lines) {\n    const candidate = [...buffer, line].join(\"\\n\");\n\n    if (candidate.length > size && buffer.length > 0) {\n      pieces.push(buffer.join(\"\\n\"));\n      buffer = [buffer[buffer.length - 1]!, line];\n    } else {\n      buffer.push(line);\n    }\n  }\n\n  if (buffer.length > 0) pieces.push(buffer.join(\"\\n\"));\n\n  return pieces.map((text, index) => ({\n    id: index + 1,\n    text,\n    source,\n  }));\n}\n";
const FILES = "import fs from \"node:fs\";\n\n// Probe F: the lesson's first step, with the names printed (the lesson prints only the count).\nconst docsDir = \"data/docs\";\n\nconst raw = fs.readdirSync(docsDir);\nconst files = raw.filter((name) => /\\.(md|txt)$/.test(name)).sort();\n\nconsole.log(\"readdir:\", raw);\nconsole.log(\"หลัง filter + sort:\", files);\nconsole.log(\"โหลดไฟล์:\", files.length);\n";
const FILTER = "import fs from \"node:fs\";\n\n// Probe F2: a folder with a .txt, a PDF and the three policies.\n// filter keeps .md/.txt; sort puts the names in code-unit order.\nconst docsDir = \"src/probe/p70/fixtures/mixed\";\n\nconst raw = fs.readdirSync(docsDir);\nconst files = raw.filter((name) => /\\.(md|txt)$/.test(name)).sort();\n\nconsole.log(\"readdir:\", raw);\nconsole.log(\"หลัง filter + sort:\", files);\nconsole.log(\"โหลดไฟล์:\", files.length);\n";
const ONEFILE = "import fs from \"node:fs\";\nimport { chunkText } from \"../../services/chunking.service.js\";\n\n// Probe G: one long policy file on its own. chunkText numbers 1..3 inside this file.\nconst name = \"benefit-policy.md\";\nconst text = fs.readFileSync(`src/probe/p70/fixtures/with-long/${name}`, \"utf8\");\n\nfor (const chunk of chunkText(text, name)) {\n  console.log(`[${chunk.id}] ${chunk.source} ${chunk.text.length} ตัวอักษร`);\n}\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  service: ts(SERVICE),
  files: ts(FILES),
  filter: ts(FILTER),
  onefile: ts(ONEFILE),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. lesson/files/onefile are lesson 76 and the scripts written for this Part;
// filter/long/map/nofilter/dupes come from those scripts. Long array lines are joined for the slide.
export const outputs: Record<string, Block> = {
  lesson: text("โหลดไฟล์: 3\nchunks ทั้งหมด: 3"),
  files: text("readdir: [ 'expense-policy.md', 'leave-policy.md', 'wfh-policy.md' ]\nหลัง filter + sort: [ 'expense-policy.md', 'leave-policy.md', 'wfh-policy.md' ]\nโหลดไฟล์: 3"),
  filter: text("readdir: [ 'expense-policy.md', 'leave-policy.md', 'manual.pdf', 'note.txt', 'wfh-policy.md' ]\nหลัง filter + sort: [ 'expense-policy.md', 'leave-policy.md', 'note.txt', 'wfh-policy.md' ]\nโหลดไฟล์: 4"),
  onefile: text("[1] benefit-policy.md 113 ตัวอักษร\n[2] benefit-policy.md 119 ตัวอักษร\n[3] benefit-policy.md 108 ตัวอักษร"),
  long: text("โหลดไฟล์: 4\nchunks ทั้งหมด: 6\n[1] benefit-policy.md (113 ตัวอักษร)\n[2] benefit-policy.md (119 ตัวอักษร)\n[3] benefit-policy.md (108 ตัวอักษร)\n[4] expense-policy.md (88 ตัวอักษร)\n[5] leave-policy.md (125 ตัวอักษร)\n[6] wfh-policy.md (104 ตัวอักษร)"),
  map: text("files: 4\nallChunks.length: 4\nallChunks[0] เป็น array: true\nallChunks[0].text: undefined\nrenumbered[0].id: 1\nrenumbered[0].source: undefined\nchunk จริงที่อยู่ข้างใน: 6"),
  nofilter: text("readdir: [ '.DS_Store', 'archive', 'logo.png', 'policy.md' ]\nอ่านได้: .DS_Store (12 ตัวอักษร)\nอ่านไม่ได้: archive → EISDIR: illegal operation on a directory, read\nอ่านได้: logo.png (15 ตัวอักษร)\nอ่านได้: policy.md (24 ตัวอักษร)\nหลัง filter: [ 'policy.md' ]\nchunks: 1"),
  dupes: text("[1] expense-policy.md\n[1] leave-policy.md\n[1] wfh-policy.md\nเก็บ rowid 1: ok\nเก็บ rowid 1: UNIQUE constraint failed on vec_chunks primary key\nเก็บ rowid 1: UNIQUE constraint failed on vec_chunks primary key"),
};
