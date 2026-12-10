import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 13,
  "slug": "langchain-streaming",
  "title": "สตรีมด้วย LangChain: ไม่ต้องแกะสายเอง",
  "language": "th",
  "slideCount": 33
};

export const topics: Topics = {
  topics: [
    { id: "stream", section: "llm.stream(): สายท่อนแทนการรอ", title: "llm.stream(): สายท่อนแทนการรอ", components: ["await llm.stream", "for await"] },
    { id: "chunk", section: "chunk.text: ข้อความของก้อนนี้", title: "chunk.text: ข้อความของก้อนนี้", components: ["text", "content", "ขนาดของก้อน"] },
    { id: "empty", section: "ก้อนที่ไม่มีข้อความ: ความคิดและใบเสร็จ", title: "ก้อนที่ไม่มีข้อความ: ความคิดและใบเสร็จ", components: ["reasoning_content", "usage_metadata", "streamUsage"] },
  ],
};

// The solutions' lesson file and the probe, read from the checkout by a script (never retyped).
const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts("import { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 15: Streaming ด้วย LangChain\n *\n * เทียบกับ lesson 06:\n * - 06 อ่าน SSE + แปลง JSON เอง\n * - 15 ใช้ llm.stream() ได้ async iterable ของ AIMessageChunk\n *\n * chunk.text คือข้อความส่วนที่เพิ่มเข้ามาในรอบนั้น\n */\n\nconst stream = await llm.stream(\"เล่าเรื่องตลกสั้น ๆ 1 เรื่อง\");\n\nlet answer = \"\";\n\nfor await (const chunk of stream) {\n  const text = chunk.text;\n  if (!text) continue;\n\n  process.stdout.write(text);\n  answer += text;\n}\n\nconsole.log(`\\n\\nรวม ${answer.length} ตัวอักษร`);\n"),
  probeH: ts("import { llm } from \"../../configs/langchain.config.js\";\n\n/** probe H: คำถามสั้น ๆ ที่ยังได้ใบเสร็จครบ */\n\nconst stream = await llm.stream(\"ตอบสั้น ๆ: 2 + 2 เท่ากับเท่าไร\");\n\nlet answer = \"\";\nlet usage;\n\nfor await (const chunk of stream) {\n  if (chunk.usage_metadata) usage = chunk.usage_metadata;\n\n  const text = chunk.text;\n  if (!text) continue;\n\n  answer += text;\n}\n\nconsole.log(\"answer:\", answer);\nconsole.log(\"usage:\", usage);\n"),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 15 and src/probe/p13 (A, B, D, F, H). Long outputs are cut with "…".
export const outputs: Record<string, Block> = {
  lesson: text("มีชายคนหนึ่งไปหาหมอแล้วบอกว่า “หมอครับ ผมคิดว่าตัวเองเป็นไก่” …\nรวม 135 ตัวอักษร"),
  probeB: text("for (const chunk of stream) {\n                    ^\n\nTypeError: stream is not iterable\n…"),
  probeD: text("chunk.choices: undefined\nanswer: \"\""),
  probeA: text("--- chunk 1 / 120\ntext: \"\"\n--- chunk 2 / 120\nreasoning_content: \"We\"\n--- chunk 98 / 120\ntext: \"มีชาย\"\n…\nก้อนที่ text ว่าง: 99"),
  probeH: text("answer: 4\nusage: {\n  input_tokens: 46,\n  output_tokens: 27,\n  total_tokens: 73,\n  …\n}"),
  probeF: text("usage ที่ลูปเก็บได้: undefined\nusage บนก้อนสุดท้าย: {\n  input_tokens: 42,\n  output_tokens: 704,\n  total_tokens: 746,\n  output_token_details: { …, reasoning: 650 }\n}"),
};
