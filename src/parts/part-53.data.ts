import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 53,
  "slug": "embedding-basics",
  "title": "Embedding: ข้อความเป็นตัวเลข",
  "language": "th",
  "slideCount": 38
};

export const topics: Topics = {
  topics: [
    { id: 'concept', section: 'embedding: ข้อความกลายเป็นพิกัด', title: 'embedding: ข้อความกลายเป็นพิกัด', components: ['หนึ่งข้อความ หนึ่ง vector', 'ความยาวคงที่ 1024', 'ตัวเลขคือพิกัด', 'ใกล้ = ความหมายคล้าย'] },
    { id: 'api', section: 'เรียก embedding จาก API', title: 'เรียก embedding จาก API', components: ['model', 'input', 'response.data[].embedding'] },
    { id: 'reuse', section: 'embed ครั้งเดียว เก็บไว้ใช้ซ้ำ', title: 'embed ครั้งเดียว เก็บไว้ใช้ซ้ำ', components: ['เก็บข้อความ + vector', 'ข้อความเดิมได้ค่าใกล้เดิม', 'embed ใหม่เมื่อเปลี่ยน'] },
  ],
};

// src/lessons/09-embeddings-rag/59-embedding-basics.ts on the solutions branch, as it is.
const LESSON = "import { embed } from \"../../services/embedding.service.js\";\n\n/**\n * Lesson 59: Embeddings เบื้องต้น\n *\n * embedding = vector ของตัวเลขที่แทนความหมายของข้อความ\n * - ความยาวคงที่ตามโมเดล (mistral-embed = 1024 มิติ)\n * - ข้อความที่ความหมายใกล้กัน vector จะอยู่ใกล้กัน\n *\n * ใช้ embed() จาก embedding.service.ts (เรียก /embeddings)\n */\n\nconst texts = [\"ฉันชอบกินพิซซ่า\", \"วันนี้ฝนตกหนักมาก\"];\nconst vectors = await embed(texts);\n\nconsole.log(\"จำนวนข้อความ:\", texts.length);\nconsole.log(\"dimensions:\", vectors[0]!.length);\nconsole.log(\n  \"ค่า 8 ตัวแรก:\",\n  vectors[0]!.slice(0, 8).map((value) => value.toFixed(4)),\n);\n\ntexts.forEach((text, index) => {\n  console.log(`\\n[${index + 1}] ${text}`);\n  console.log(\"vector length:\", vectors[index]!.length);\n});\n\n// ค่าใช้จ่าย/เวลา: embed ครั้งเดียวแล้วเก็บ vector ไว้ใช้ซ้ำ\n// อย่า embed เอกสารเดิมซ้ำทุกครั้งที่ค้นหา\n";

// src/services/embedding.service.ts on the solutions branch, as it is.
const SERVICE = "import { llmClient } from \"../configs/axios.config.js\";\nimport { env } from \"../configs/env.config.js\";\n\n/**\n * Embedding service กลาง\n *\n * ใช้ร่วมกันใน lesson 59–60 (embeddings + similarity)\n * และ lesson 63 เป็นต้นไป (sqlite-vec / semantic RAG)\n */\nexport async function embed(texts: string[]): Promise<number[][]> {\n  const response = await llmClient.post(\"/embeddings\", {\n    model: env.EMBEDDING_MODEL,\n    input: texts,\n  });\n\n  return response.data.data.map(\n    (item: { embedding: number[] }) => item.embedding,\n  );\n}\n\n/** cosine similarity: 1 = ทิศเดียวกัน, 0 = ไม่เกี่ยวข้อง */\nexport function cosineSimilarity(a: number[], b: number[]): number {\n  let dot = 0;\n  let normA = 0;\n  let normB = 0;\n\n  for (let i = 0; i < a.length; i++) {\n    dot += a[i]! * b[i]!;\n    normA += a[i]! * a[i]!;\n    normB += b[i]! * b[i]!;\n  }\n\n  return dot / (Math.sqrt(normA) * Math.sqrt(normB));\n}\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON), service: ts(SERVICE) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (mistral-embed). The raw-shape, lengths, shape, repeat and wrong-use runs are from
// small scripts written for this Part (not in the repo); long outputs are cut and marked with "…".
export const outputs: Record<string, Block> = {
  lesson: text("จำนวนข้อความ: 2\ndimensions: 1024\n…"),
  raw: text("…\nobject: list\nmodel: mistral-embed\nusage: { prompt_tokens: 38, total_tokens: 38 }\nคีย์ data[0]: [ 'index', 'object', 'embedding' ]\n…"),
  lengths: text("ความยาวข้อความ: 15 vs 105 ตัวอักษร\ndimensions: 1024 vs 1024\n…"),
  shape: text("vectors.length: 2\ntypeof vectors[0]: object\nvectors[0].length: undefined\nvectors[0][0]: undefined\nvectors[0].embedding.length: 1024\n…"),
  repeat: text("…\nembed ซ้ำ ผลต่างสูงสุด: 0.000012053176760673523"),
  wrongUse: text("--- กรณี 1: model = โมเดลแชต กับ /embeddings ---\nstatus: 400\nmessage: embedding is not supported by opencode-go provider\n\n--- กรณี 2: เอา vector ใส่ content ของแชต ---\nstatus: 400\nmessage: Invalid request payload"),
};
