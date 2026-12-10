import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 6,
  "slug": "streaming",
  "title": "คำตอบไหลมาทีละท่อน",
  "language": "th",
  "slideCount": 44
};

export const topics: Topics = {
  topics: [
    { id: 'stream', section: 'stream: true — เสิร์ฟทีละคำ', title: 'stream: true — เสิร์ฟทีละคำ', components: ['stream: true', 'stream_options.include_usage'] },
    { id: 'wire', section: 'อ่านสาย SSE: ทีละบรรทัด', title: 'อ่านสาย SSE: ทีละบรรทัด', components: ['responseType', 'readline', 'data: + JSON.parse'] },
    { id: 'delta', section: 'delta.content — ท่อนที่เพิ่ม', title: 'delta.content — ท่อนที่เพิ่ม', components: ['delta.content', 'answer += delta'] },
    { id: 'abort', section: 'AbortController: หยุดกลางทาง', title: 'AbortController: หยุดกลางทาง', components: ['AbortController', 'signal', 'abort()'] },
  ],
};

// src/lessons/01-api-basics/06-streaming.ts on the solutions branch, as it is.
const LESSON = "import readline from \"node:readline\";\nimport axios from \"axios\";\nimport { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 06: Streaming (SSE)\n *\n * ปกติเราจะรอโมเดลตอบจนจบแล้วค่อยได้ JSON ก้อนเดียว\n * stream: true ทำให้ได้ข้อมูลไหลมาทีละ chunk ระหว่างที่โมเดลยังพิมพ์อยู่\n *\n * รูปแบบที่ได้ (Server-Sent Events):\n *   data: {\"choices\":[{\"delta\":{\"content\":\"วัน\"}}]}\n *   data: {\"choices\":[{\"delta\":{\"content\":\"นี้\"}}]}\n *   data: [DONE]\n *\n * จุดสำคัญ:\n * - delta.content เป็น \"ข้อความที่เพิ่มเข้ามา\" ไม่ใช่ข้อความเต็ม\n * - chunk อาจตัดกลางบรรทัดได้ → ใช้ readline ช่วย buffer ให้\n * - ต้องเช็ค [DONE] เพื่อหยุดอ่าน\n */\n\ntype StreamChunk = {\n  choices?: Array<{\n    delta?: { content?: string };\n    finish_reason?: string | null;\n  }>;\n  usage?: {\n    prompt_tokens: number;\n    completion_tokens: number;\n    total_tokens: number;\n  } | null;\n};\n\nasync function streamChat(\n  prompt: string,\n  signal?: AbortSignal,\n): Promise<string> {\n  const response = await llmClient.post(\n    \"/chat/completions\",\n    {\n      model: env.LLM_MODEL,\n      messages: [\n        { role: \"system\", content: \"ตอบสั้น ๆ\" },\n        { role: \"user\", content: prompt },\n      ],\n      stream: true,\n      stream_options: { include_usage: true }, // ขอ usage ใน chunk สุดท้ายด้วย\n      temperature: 0,\n    },\n    {\n      responseType: \"stream\", // สำคัญ: ให้ axios คืน Readable stream ไม่ใช่ JSON\n      signal,\n    },\n  );\n\n  // readline ช่วยรวม fragment ที่ตัดกลางบรรทัดให้เป็น line ที่สมบูรณ์\n  const lines = readline.createInterface({ input: response.data });\n  let answer = \"\";\n\n  for await (const line of lines) {\n    if (!line.startsWith(\"data:\")) continue;\n\n    const payload = line.slice(\"data:\".length).trim();\n    if (payload === \"[DONE]\") break;\n\n    const chunk: StreamChunk = JSON.parse(payload);\n    const delta = chunk.choices?.[0]?.delta?.content;\n\n    if (delta) {\n      process.stdout.write(delta);\n      answer += delta;\n    }\n\n    if (chunk.usage) {\n      console.log(\"\\n\\nusage:\", chunk.usage);\n    }\n  }\n\n  return answer;\n}\n\n// ---------- 1) streaming แบบปกติ ----------\nconsole.log(\"--- streaming ---\");\nconst answer = await streamChat(\"เล่าเรื่องตลกสั้น ๆ 1 เรื่อง\");\nconsole.log(`\\n\\nรวม ${answer.length} ตัวอักษร`);\n\n// ---------- 2) ยกเลิกกลางทางด้วย AbortController ----------\n// ใช้เมื่อผู้ใช้กดปุ่ม stop — ไม่ต้องรอโมเดลตอบจบ\nconsole.log(\"\\n--- abort หลัง 3 วินาที ---\");\nconst controller = new AbortController();\nsetTimeout(() => controller.abort(), 3000);\n\ntry {\n  await streamChat(\n    \"เขียนเรื่องยาว ๆ เกี่ยวกับทะเล 10 ประโยค\",\n    controller.signal,\n  );\n} catch (error) {\n  if (\n    axios.isCancel(error) ||\n    (error instanceof Error && error.name === \"AbortError\")\n  ) {\n    console.log(\"\\n[aborted] ยกเลิกคำตอบกลางทางแล้ว (ไม่ต้องรอจนจบ)\");\n  } else {\n    throw error;\n  }\n}\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  usage: ts(LESSON),
  run: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs of the lesson and of src/probe/p06, 2026-12-04. Trimmed with "…".
export const outputs: Record<string, Block> = {
  usage: text("usage: {\n  prompt_tokens: 46,\n  completion_tokens: 97,\n  total_tokens: 143,\n  …\n}"),
  run: text("--- streaming ---\nมีชายคนหนึ่งไปหาหมอ บอกว่า “หมอครับ ผมคิดว่าตัวเองเป็นสุนัข”\nหมอถาม “เริ่มเป็นตั้งแต่เมื่อไหร่?”\n…\nรวม 140 ตัวอักษร"),
  raw: text("data: {\"choices\":[{\"delta\":{\"content\":\"ได้\"}}], …}\ndata: {\"choices\":[{\"delta\":{\"content\":\"ครับ ส่ง\"}}], …}\n…\ndata: [DONE]"),
  a: text("ช่องใน choices[0]: index, finish_reason, logprobs, delta\nTypeError: Cannot read properties of undefined (reading 'content')"),
  b: text("จำนวนท่อนที่ได้รับ: 4\nanswer = \" มาก\"\nความยาว: 4 ตัวอักษร"),
  c: text("อ่านได้ถึง: \"ได้เลยครับ จะให้ตอบเรื่องอะไรครับ\"\nSyntaxError: Unexpected token 'D', \"[DONE]\" is not valid JSON"),
  d: text("รอจนจบ: 2.5 วินาที\ntypeof response.data: string\nTypeError: input.on is not a function"),
  fragments: text("ท่อนที่ได้ 28 ท่อน:\n1. \"วัน\"\n2. \"หนึ่ง\"\n3. \"ครูถาม\"\n4. \"ว่า\"\n…\nต่อกัน: \"วันหนึ่งครูถามว่า “ใครเคยโกหกบ้าง?” …"),
  abort3: text("--- abort หลัง 3 วินาที ---\n\n[aborted] ยกเลิกคำตอบกลางทางแล้ว (ไม่ต้องรอจนจบ)"),
  abort10: text("1. ตอนเช้าทะเลสงบ…เป็นกระจกสีฟ้าใบใหญ่.\n2. ฉันเดินเท้าเปล่า…ยังอุ่นจากแสงแดดเมื่อวาน.\n3. กลิ่นเค็มของลมลอยมาพร้อมเสียง\n[aborted] หลัง 10.0 วินาที\nเก็บได้ 156 ตัวอักษร"),
};
