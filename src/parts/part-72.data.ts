import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 72,
  "slug": "reranking",
  "title": "reranking: จัดอันดับการ์ดใหม่ก่อนตอบ",
  "language": "th",
  "slideCount": 38
};

export const topics: Topics = {
  topics: [
    {
      id: 'twoStages',
      section: 'rerank: อ่านการ์ดพร้อมคำถาม',
      title: 'rerank: อ่านการ์ดพร้อมคำถาม',
      components: ['ตัวค้นรอบแรก', 'หน้าต่างผู้สมัคร k', 'reranker'],
    },
    {
      id: 'call',
      section: 'การเรียก reranker: ส่งอะไรไป ได้อะไรกลับ',
      title: 'การเรียก reranker: ส่งอะไรไป ได้อะไรกลับ',
      components: ['การ์ด + id', 'คำถาม', 'schema ranking', 'map กลับเป็นการ์ด'],
    },
    {
      id: 'use',
      section: 'ใช้ลำดับใหม่: ตัด top-k และราคาที่จ่าย',
      title: 'ใช้ลำดับใหม่: ตัด top-k และราคาที่จ่าย',
      components: ['ตัด top-2', '1 เที่ยว = 1 ครั้งเรียกโมเดล'],
    },
  ],
};

// src/lessons/12-rag-advanced/78-reranking.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { keywordScore } from \"../../services/keyword.service.js\";\nimport { demoChunks } from \"../../services/rag-demo.service.js\";\n\n/**\n * Lesson 78: Reranking\n *\n * สมมติว่า retriever รอบแรกเป็น keyword (จัดอันดับหยาบ)\n * แล้วใช้ LLM อ่าน \"คำถาม + chunk\" พร้อมกันเพื่อจัดอันดับใหม่\n *\n * ในของจริงอาจใช้ cross-encoder model เป็น reranker\n */\n\nconst question = \"WFH ได้กี่วัน\";\n\nconst candidates = demoChunks\n  .map((chunk) => ({\n    id: chunk.id,\n    text: chunk.text,\n    score: keywordScore(question, chunk.text),\n  }))\n  .sort((a, b) => b.score - a.score)\n  .slice(0, 5);\n\nconsole.log(\"ก่อน rerank (keyword ranking):\");\ncandidates.forEach((item, index) => {\n  console.log(`${index + 1}. [${item.id}] ${item.text.slice(0, 60)}`);\n});\n\nconst rerankSchema = z.object({\n  ranking: z\n    .array(z.number().int())\n    .describe(\"id ของ candidate เรียงจากเกี่ยวข้องมากที่สุดไปน้อยที่สุด\"),\n});\n\nconst reranker = llm.withStructuredOutput(rerankSchema);\n\nconst verdict = await reranker.invoke([\n  new HumanMessage(\n    [\n      \"จัดอันดับ chunk ต่อไปนี้ตามความเกี่ยวข้องกับคำถาม\",\n      \"ตอบเป็น id เรียงจากดีที่สุดไปแย่ที่สุด\",\n      \"\",\n      `คำถาม: ${question}`,\n      \"\",\n      ...candidates.map((item) => `[${item.id}] ${item.text}`),\n    ].join(\"\\n\"),\n  ),\n]);\n\nconsole.log(\"\\nหลัง rerank:\");\nverdict.ranking.forEach((id, index) => {\n  const item = candidates.find((candidate) => candidate.id === id);\n  if (item) console.log(`${index + 1}. [${id}] ${item.text.slice(0, 60)}`);\n});";

// src/probe/p72/a-paraphrase.ts — the script this Part's probe outputs come from (not in the lesson repo).
const PROBE_A = "import { HumanMessage } from \"@langchain/core/messages\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { keywordScore } from \"../../services/keyword.service.js\";\nimport { buildRagPrompt, demoChunks } from \"../../services/rag-demo.service.js\";\n\n// คำถามเรื่องลาพักร้อน แต่ใช้คำพ้อง \"หยุดพักผ่อน\" (keyword เห็นแค่ตัวอักษร)\nconst question = \"หยุดพักผ่อนได้กี่วัน\";\n\nconst candidates = demoChunks\n  .map((chunk) => ({ id: chunk.id, text: chunk.text, score: keywordScore(question, chunk.text) }))\n  .sort((a, b) => b.score - a.score)\n  .slice(0, 5);\n\nconsole.log(\"ก่อน rerank (keyword ranking):\");\ncandidates.forEach((item, index) => {\n  console.log(`${index + 1}. [${item.id}] ${item.score.toFixed(3)} ${item.text.slice(0, 50)}`);\n});\n\nconst rerankSchema = z.object({\n  ranking: z\n    .array(z.number().int())\n    .describe(\"id ของ candidate เรียงจากเกี่ยวข้องมากที่สุดไปน้อยที่สุด\"),\n});\nconst reranker = llm.withStructuredOutput(rerankSchema);\n\nconst startedAt = Date.now();\nconst verdict = await reranker.invoke([\n  new HumanMessage(\n    [\n      \"จัดอันดับ chunk ต่อไปนี้ตามความเกี่ยวข้องกับคำถาม\",\n      \"ตอบเป็น id เรียงจากดีที่สุดไปแย่ที่สุด\",\n      \"\",\n      `คำถาม: ${question}`,\n      \"\",\n      ...candidates.map((item) => `[${item.id}] ${item.text}`),\n    ].join(\"\\n\"),\n  ),\n]);\nconst elapsed = Date.now() - startedAt;\n\nconsole.log(`\\nหลัง rerank (ใช้เวลา ${elapsed} ms):`);\nconst reranked = verdict.ranking\n  .map((id) => candidates.find((candidate) => candidate.id === id))\n  .filter((item) => item !== undefined);\nreranked.forEach((item, index) => {\n  console.log(`${index + 1}. [${item.id}] ${item.text.slice(0, 50)}`);\n});\n\nconst answer = async (items: typeof candidates, label: string) => {\n  const context = items\n    .slice(0, 2)\n    .map((item, index) => `[${index + 1}] ${item.text}`)\n    .join(\"\\n\");\n  const reply = await llm.invoke([new HumanMessage(buildRagPrompt(context, question))]);\n  console.log(`\\nAI (${label}):`, reply.text);\n};\n\nawait answer(candidates, \"context = 2 ใบแรกของ keyword\");\nawait answer(reranked as typeof candidates, \"context = 2 ใบแรกหลัง rerank\");";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  probeA: ts(PROBE_A),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs: the lesson on 2026-12-04, and this Part's probe scripts the same day (deepseek-v4.1-flash).
// Long runs are cut where "…" stands; a slide says so in its notice.
export const outputs: Record<string, Block> = {
  lesson: text("ก่อน rerank (keyword ranking):\n1. [5] พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล\n2. [7] พนักงานที่ทำงานครบ 1 ปีได้รับวันลาพักร้อน 15 วัน และทำงานจาก\n…\nหลัง rerank:\n1. [5] พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล\n2. [7] พนักงานที่ทำงานครบ 1 ปีได้รับวันลาพักร้อน 15 วัน และทำงานจาก\n…"),
  probeAOrder: text("ก่อน rerank (keyword ranking):\n1. [7] 0.526 พนักงานที่ทำงานครบ 1 ปีได้รับวันลาพักร้อน 15 วัน แ\n2. [5] 0.421 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ\n…\nหลัง rerank (ใช้เวลา 10576 ms):\n1. [1] พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงาน\n2. [7] พนักงานที่ทำงานครบ 1 ปีได้รับวันลาพักร้อน 15 วัน แ\n…"),
  probeAAnswer: text("AI (context = 2 ใบแรกของ keyword): พนักงานที่ทำงานครบ 1 ปี ได้รับวันลาพักร้อน 15 วัน\n…\nAI (context = 2 ใบแรกหลัง rerank): พนักงานใหม่หยุดพักร้อนได้ 10 วันต่อปี และเมื่อทำงานครบ 1 ปี จะได้ 15 วันต่อปี"),
  probeB: text("อันดับทั้งหมดจาก keyword:\n1. [7] 0.526 ← อยู่ในหน้าต่าง k = 2\n2. [5] 0.421 ← อยู่ในหน้าต่าง k = 2\n3. [1] 0.316 \n…\nการ์ดที่ reranker ได้เห็น: 7, 5\n…\nAI: พนักงานที่ทำงานครบ 1 ปี ได้รับวันลาพักร้อน 15 วัน"),
  probeC: text("id ที่ reranker ตอบ: [ 3, 1, 4, 2, 5 ]\nid ที่อยู่ในหน้าต่างจริง: [ 7, 5, 1, 2, 6 ]\nโค้ดของ lesson พิมพ์แบบนี้ (หา id ในกอง candidate):\n2. [1] พนักงานใหม่มีสิทธิลาพักร้อน 10 วันต่อปี เมื่อทำงาน\n4. [2] การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรอ\n5. [5] พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ"),
  probeD: text("หลัง rerank (ตามที่ครัวตอบ):\n1. [1]\n2. [7]\n…\nเอา score เดิมมา sort ทับ:\n1. [7] 0.526\n2. [5] 0.421\n3. [1] 0.316\n…"),
};
