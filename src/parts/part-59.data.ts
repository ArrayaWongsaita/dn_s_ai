import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 59,
  "slug": "rag-keyword",
  "title": "ค้นเอกสารด้วยคำ แล้วให้ AI ตอบ",
  "language": "th",
  "slideCount": 37
};

export const topics: Topics = {
  topics: [
    { id: 'score', section: 'ค้นด้วยคำ: ให้คะแนนการ์ด', title: 'ค้นด้วยคำ: ให้คะแนนการ์ด', tagline: 'ให้คะแนนการ์ดแต่ละใบว่าตรงกับคำถามแค่ไหน', components: ['normalize', 'bigram', 'Set + นับคู่', 'score'] },
    { id: 'topk', section: 'หยิบ k ใบที่คะแนนสูงสุด', title: 'หยิบ k ใบที่คะแนนสูงสุด', tagline: 'เรียงจากมากไปน้อย แล้วตัดแค่ k ใบ', components: ['map → sort → slice', 'context [1] [2]'] },
    { id: 'answer', section: 'ตอบจาก context ที่หยิบมา', title: 'ตอบจาก context ที่หยิบมา', tagline: 'แนบการ์ดที่ค้นได้ + กฎ แล้วให้ครัวตอบ', components: ['กฎใช้ข้อมูลนี้', 'กฎไม่พบ', 'context', 'คำถาม'] },
  ],
};

// Written by scripts of this run from the files on the solutions branch, never retyped:
//   src/lessons/09-embeddings-rag/65-rag-keyword.ts
//   src/services/keyword.service.ts
//   src/services/rag-demo.service.ts

const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { keywordScore } from \"../../services/keyword.service.js\";\nimport { buildRagPrompt, policyTexts } from \"../../services/rag-demo.service.js\";\n\n/**\n * Lesson 65: RAG แบบ keyword (ยังไม่ใช้ embeddings)\n *\n * ขั้นตอน RAG พื้นฐาน:\n * 1. chunk เอกสาร (ใช้ policyTexts ที่แบ่งไว้แล้ว)\n * 2. ให้คะแนน chunk เทียบกับคำถาม\n * 3. หยิบ top-k\n * 4. ยัด context ให้โมเดลตอบ\n *\n * ภาษาไทยไม่มีช่องว่างระหว่างคำ → keywordScore ใช้ bigram (2 ตัวอักษร) ช่วยจับคำ\n * (ดู src/services/keyword.service.ts)\n */\n\nconst question = \"ลาพักร้อนได้กี่วัน\";\n\nconst top = policyTexts\n  .map((chunk) => ({ chunk, score: keywordScore(question, chunk) }))\n  .sort((a, b) => b.score - a.score)\n  .slice(0, 2);\n\nconsole.log(\"top chunks:\");\nfor (const item of top) {\n  console.log(item.score.toFixed(2), item.chunk);\n}\n\nconst context = top\n  .map((item, index) => `[${index + 1}] ${item.chunk}`)\n  .join(\"\\n\");\n\nconst answer = await llm.invoke([\n  new HumanMessage(buildRagPrompt(context, question)),\n]);\n\nconsole.log(\"\\nAI:\", answer.text);";
const KEYWORD = "/**\n * Keyword search แบบง่ายสำหรับภาษาไทย (lesson 65, 67, 77, 78)\n *\n * ภาษาไทยไม่มีช่องว่างระหว่างคำ → แตกเป็น bigram (ทีละ 2 ตัวอักษร)\n * แล้ววัดว่า bigram ของคำถามไปโผล่ใน chunk กี่ตัว\n */\nexport function bigrams(text: string): string[] {\n  // \\p{M} = สระบน/ล่าง + วรรณยุกต์ไทย (ถ้าไม่ใส่ \"ลาพักร้อน\" จะกลายเป็น \"ลาพกรอน\")\n  const normalized = text.toLowerCase().replace(/[^\\p{L}\\p{M}\\p{N}]+/gu, \"\");\n\n  return Array.from(\n    { length: Math.max(normalized.length - 1, 0) },\n    (_, index) => normalized.slice(index, index + 2),\n  );\n}\n\n/** สัดส่วน bigram ของคำถามที่พบใน chunk (0–1) */\nexport function keywordScore(query: string, chunk: string): number {\n  const queryGrams = bigrams(query);\n  const chunkGrams = new Set(bigrams(chunk));\n  const matches = queryGrams.filter((gram) => chunkGrams.has(gram)).length;\n\n  return matches / Math.max(queryGrams.length, 1);\n}\n\n/**\n * Reciprocal Rank Fusion: รวมหลาย ranking เป็นอันดับเดียว\n *   score(item) = Σ 1 / (k + rank)   (rank เริ่มที่ 1, k = 60 ตามงานวิจัยต้นฉบับ)\n * สนใจแค่ \"อันดับ\" ไม่สนคะแนนดิบ → รวม distance กับ keyword score ได้แม้คนละสเกล\n */\nexport function rrf<T>(rankings: T[][], k = 60): Array<[T, number]> {\n  const scores = new Map<T, number>();\n\n  for (const ranking of rankings) {\n    ranking.forEach((item, index) => {\n      scores.set(item, (scores.get(item) ?? 0) + 1 / (k + index + 1));\n    });\n  }\n\n  return [...scores.entries()].sort((a, b) => b[1] - a[1]);\n}";
const RAGDEMO = "import type Database from \"better-sqlite3\";\nimport { embed } from \"./embedding.service.js\";\nimport {\n  openVectorDb,\n  replaceChunks,\n  searchChunks,\n  type VectorMatch,\n} from \"./vector-store.service.js\";\n\n/**\n * ชุดข้อมูลตัวอย่างสำหรับ lesson 65–67, 77–80, 87\n * ใช้ร่วมกันเพื่อไม่ต้อง copy เอกสาร/ขั้นตอน index ซ้ำ\n */\nexport const demoChunks = [\n  {\n    id: 1,\n    text: \"พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\",\n    source: \"handbook\",\n    category: \"leave\",\n  },\n  {\n    id: 2,\n    text: \"การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\",\n    source: \"handbook\",\n    category: \"leave\",\n  },\n  {\n    id: 3,\n    text: \"บริษัทมีประกันสุขภาพให้พนักงานทุกคน เริ่มมีผลหลังผ่านทดลองงาน 120 วัน\",\n    source: \"handbook\",\n    category: \"benefit\",\n  },\n  {\n    id: 4,\n    text: \"การเบิกค่าเดินทางต้องมีใบเสร็จและส่งภายใน 30 วันนับจากวันที่ใช้จ่าย\",\n    source: \"finance\",\n    category: \"expense\",\n  },\n  {\n    id: 5,\n    text: \"พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล่วงหน้า\",\n    source: \"handbook\",\n    category: \"wfh\",\n  },\n  {\n    id: 6,\n    text: \"รหัสผ่านต้องมีความยาวอย่างน้อย 12 ตัวอักษร และเปลี่ยนทุก 90 วัน\",\n    source: \"it\",\n    category: \"security\",\n  },\n  {\n    id: 7,\n    text: \"พนักงานที่ทำงานครบ 1 ปีได้รับวันลาพักร้อน 15 วัน และทำงานจากบ้านได้ 1 วันต่อสัปดาห์\",\n    source: \"handbook\",\n    category: \"mixed\",\n  },\n];\n\n/** นโยบายพื้นฐาน 5 ข้อ (id 1–5) ใช้ใน lesson 65–67 */\nexport const policyTexts = demoChunks.slice(0, 5).map((chunk) => chunk.text);\n\n/** prompt RAG มาตรฐาน: ตอบจาก context เท่านั้น */\nexport function buildRagPrompt(context: string, question: string): string {\n  return [\n    \"ตอบคำถามโดยใช้ข้อมูลต่อไปนี้เท่านั้น\",\n    \"ถ้าไม่พบคำตอบให้บอกว่าไม่พบข้อมูล\",\n    \"\",\n    context,\n    \"\",\n    `คำถาม: ${question}`,\n  ].join(\"\\n\");\n}\n\nexport async function buildDemoIndex(): Promise<Database.Database> {\n  const vectors = await embed(demoChunks.map((chunk) => chunk.text));\n  const db = openVectorDb();\n\n  replaceChunks(\n    db,\n    demoChunks.map((chunk, index) => ({\n      id: chunk.id,\n      text: chunk.text,\n      source: chunk.source,\n      category: chunk.category,\n      vector: vectors[index]!,\n    })),\n  );\n\n  return db;\n}\n\nexport async function searchDemo(\n  db: Database.Database,\n  question: string,\n  k = 5,\n): Promise<VectorMatch[]> {\n  const [queryVector] = await embed([question]);\n\n  return searchChunks(db, queryVector!, k);\n}";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });
const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// The same lesson file under two names: each slide shows one excerpt of its one real run,
// and an `Example` shows the output stored under its own snippet.
export const listings: Record<string, Listing> = {
  lessonTop: ts(LESSON),
  lessonAsk: ts(LESSON),
  bigramsCode: ts(KEYWORD),
  promptCode: ts(RAGDEMO),
};

// Real runs, 2026-12-04 (ChatOpenAI temperature 0, tsx). Outputs of the scripts in
// src/probe/p59 are marked on their slide with the notice that they are not in the repo.
// Long lines are cut with "…" and the slide says which lines were dropped.
export const outputs: Record<string, Block> = {
  lessonTop: text("top chunks:\n0.59 พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n0.41 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล่วงหน้า"),
  lessonAsk: text("AI: พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี และเมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน"),
  scores: text("คำถาม: ลาพักร้อนได้กี่วัน\nbigrams ของคำถาม: ลา าพ พั ัก กร ร้ ้อ อน นไ ได ด้ ้ก กี ี่ ่ว วั ัน\nจำนวน bigram: 17\n\n[1] score 0.59 | ตรง 10/17\n   bigram ที่ตรง: ลา าพ พั ัก กร ร้ ้อ อน วั ัน\n…\n[5] score 0.41 | ตรง 7/17\n   bigram ที่ตรง: ัก นไ ได ด้ ่ว วั ัน"),
  spaceSplit: text("token ของคำถาม: [ 'ลาพักร้อนได้กี่วัน' ]\n[1] 0.00 พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n[2] 0.00 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\n…\ntop chunks:\n0.00 พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n0.00 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\n\nAI: พนักงานใหม่ลาพักร้อนได้ 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน"),
  unsorted: text("slice ก่อน sort → 2 ใบแรกของเอกสาร:\n0.59 พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n0.35 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\n\nsort กลับด้าน → 2 ใบที่คะแนนน้อยสุด:\n0.24 บริษัทมีประกันสุขภาพให้พนักงานทุกคน เริ่มมีผลหลังผ่านทดลองงาน 120 วัน\n0.24 การเบิกค่าเดินทางต้องมีใบเสร็จและส่งภายใน 30 วันนับจากวันที่ใช้จ่าย\n\n…\nAI (context = 2 ใบที่น้อยสุด): ไม่พบข้อมูล"),
  paraphrase: text("คำถาม: หยุดพักผ่อนได้กี่วัน\n0.42 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล่วงหน้า\n0.32 พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n0.26 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\n0.21 บริษัทมีประกันสุขภาพให้พนักงานทุกคน เริ่มมีผลหลังผ่านทดลองงาน 120 วัน\n0.16 การเบิกค่าเดินทางต้องมีใบเสร็จและส่งภายใน 30 วันนับจากวันที่ใช้จ่าย\n\nk = 2 → AI: พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปี เพิ่มเป็น 15 วัน\nk = 1 → AI: ไม่พบข้อมูล"),
  prompt: text("ตอบคำถามโดยใช้ข้อมูลต่อไปนี้เท่านั้น\nถ้าไม่พบคำตอบให้บอกว่าไม่พบข้อมูล\n\n[1] พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงานครบ 1 ปีเพิ่มเป็น 15 วัน\n[2] พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล่วงหน้า\n\nคำถาม: ลาพักร้อนได้กี่วัน"),
  norule: text("ไม่มีกฎ → AI: ตามกฎหมายแรงงาน (พ.ร.บ.คุ้มครองแรงงาน) ลูกจ้างที่ทำงานติดต่อกันครบ 1 ปี มีสิทธิลาพักร้อน/ลาหยุดพักผ่อนประจำปี **ไม่น้อยกว่าปีละ 6 วัน** โดยบริษัทอาจให้มากกว่านี้ได้ตามข้อตกลงหรือระเบียบบริษัท\n\nมีกฎ → AI: ไม่พบข้อมูล"),
};
