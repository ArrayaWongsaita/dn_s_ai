import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 18,
  "slug": "agent-streaming",
  "title": "สตรีมจาก agent: เห็นทุกขั้น",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'stream', section: 'agent.stream: เปิดสายทั้งลูป', title: 'agent.stream: เปิดสายทั้งลูป', components: ['await เปิดสาย', 'คู่ [chunk, metadata]', 'metadata.langgraph_node'] },
    { id: 'messages', section: 'messages: สายเดียวหลายต้นทาง', title: 'messages: สายเดียวหลายต้นทาง', components: ['chunk.text', 'metadata.langgraph_node', 'tool_call_chunks'] },
    { id: 'updates', section: 'updates: ความคืบหน้าทีละขั้น', title: 'updates: ความคืบหน้าทีละขั้น', components: ['ชื่อขั้น', 'state.messages', 'ข้อความเต็ม'] },
  ],
};

// src/lessons/03-agents/20-agent-streaming.ts on the solutions branch, exactly as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 20: Streaming จาก agent\n *\n * Lesson 15 ใช้ llm.stream() กับ model ตรง ๆ\n * lesson นี้ stream ทั้ง agent loop — เห็นทั้ง tool call และคำตอบ\n *\n * streamMode: \"messages\" → ได้ [messageChunk, metadata]\n * streamMode: \"updates\"  → ได้ state หลังแต่ละ step\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt:\n    \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ และใช้ tool calculate เมื่อต้องคำนวณ\",\n});\n\nconsole.log(\"--- stream messages ---\");\n\nconst stream = await agent.stream(\n  {\n    messages: [new HumanMessage(\"ช่วยเล่าเรื่องตลกสั้น ๆ แล้วบอกว่า 12 * 12 เป็นเท่าไร\")],\n  },\n  { streamMode: \"messages\" },\n);\n\nfor await (const [chunk, metadata] of stream) {\n  // chunk ที่เป็น tool call ไม่มี text → ถูกข้ามตรงนี้ด้วย\n  if (!chunk.text) continue;\n\n  // แสดงเฉพาะ token จาก node ของโมเดล (ไม่รวม tool result จาก node \"tools\")\n  // createAgent ใน langchain 1.x ตั้งชื่อ node ของโมเดลว่า \"model_request\"\n  if (metadata.langgraph_node === \"model_request\") {\n    process.stdout.write(chunk.text);\n  }\n}\n\nconsole.log(\"\\n\\n--- stream updates ---\");\n\nconst updates = await agent.stream(\n  {\n    messages: [new HumanMessage(\"2 + 2 เท่ากับเท่าไร\")],\n  },\n  { streamMode: \"updates\" },\n);\n\nfor await (const update of updates) {\n  console.log(\"update:\", Object.keys(update));\n}\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  lessonMessages: ts(LESSON),
  lessonUpdates: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash via the course gateway).
// lessonMessages / lessonUpdates: the lesson itself (run 2). probeA–probeE: src/probe/p18/.
// Trimmed with "…" and marked on the slide.
export const outputs: Record<string, Block> = {
  lessonMessages: text("เรื่องตลกสั้น ๆ 🐔\n…\n12 × 12 = **144** ครับ ✅"),
  lessonUpdates: text("update: [ 'model_request' ]\nupdate: [ 'tools' ]\nupdate: [ 'model_request' ]"),
  probeA: text("[tools] {\"expression\":\"12 * 12\",\"result\":144}\n12 × 12 = **144** ครับ"),
  probeB: text("update 1: keys=[\"model_request\"] text=undefined\nupdate 2: keys=[\"tools\"] text=undefined\nupdate 3: keys=[\"model_request\"] text=undefined\ntotal updates: 3"),
  probeC: text("TypeError: stream is not async iterable\n    at <anonymous> (…/c-no-await.ts:21:29)\n…\nNode.js v26.13.1"),
  probeD: text("tool_calls: [{\"name\":\"calculate\",\"args\":{}}]"),
  probeE: text("update 1: node=model_request\n  [ai] \"\"\nupdate 2: node=tools\n  [tool] \"{\\\"expression\\\":\\\"2 + 2\\\",\\\"result\\\":4}\"\nupdate 3: node=model_request\n  [ai] \"2 + 2 = 4\""),
};
