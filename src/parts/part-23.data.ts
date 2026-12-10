import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 23,
  "slug": "agent-summarization",
  "title": "ให้ agent สรุปความจำเก่า",
  "language": "th",
  "slideCount": 31
};

export const topics: Topics = {
  topics: [
    { id: 'mw', section: 'summarizationMiddleware: ด่านย่อประวัติ', title: 'summarizationMiddleware: ด่านย่อประวัติ', components: ['model', 'middleware: [...]'] },
    { id: 'knobs', section: 'trigger กับ keep: เมื่อไรย่อ เก็บกี่ใบ', title: 'trigger กับ keep', tagline: 'เมื่อไรย่อ เก็บกี่ใบ', components: ['trigger', 'counter', 'keep'] },
    { id: 'after', section: 'หลังย่อ: เหลืออะไร เสียอะไร', title: 'หลังย่อ: เหลืออะไร เสียอะไร', components: ['note', 'kept', 'lossy'] },
  ],
};

// src/lessons/04-memory/26-agent-summarization.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent, summarizationMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 26: summarizationMiddleware\n *\n * เมื่อ history ยาวเกิน budget การตัดทิ้งเฉย ๆ จะทำให้ลืมเรื่องสำคัญ\n * summarizationMiddleware จะสรุปข้อความเก่าแล้วเก็บ summary ไว้แทน\n *\n * trigger = เมื่อไรจะสรุป (tokens / messages)\n * keep    = เก็บข้อความล่าสุดกี่ข้อความ\n */\n\nconst summaryMiddleware = summarizationMiddleware({\n  model: llm,\n  trigger: { tokens: 300 },\n  keep: { messages: 4 },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: new MemorySaver(),\n  middleware: [summaryMiddleware],\n});\n\nconst config = { configurable: { thread_id: \"summary-demo-1\" } };\n\n// จำลองประวัติยาว ๆ โดยไม่ต้องเรียก API หลายรอบ\nconst history = Array.from({ length: 10 }, (_, i) => [\n  new HumanMessage(\n    `ข้อความเก่าครั้งที่ ${i + 1}: ${\"ฉันคุยเรื่องงานและวางแผนทริป \".repeat(12)}`,\n  ),\n  { role: \"assistant\" as const, content: `รับทราบครั้งที่ ${i + 1}` },\n]).flat();\n\nconst result = await agent.invoke(\n  {\n    messages: [\n      ...history,\n      new HumanMessage(\"สรุปสั้น ๆ ว่าฉันคุยเรื่องอะไรไปบ้าง\"),\n    ],\n  },\n  config,\n);\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);\nconsole.log(\"\\nmessages หลัง summarize:\", result.messages.length);\n\nfor (const message of result.messages.slice(0, 3)) {\n  console.log(`- ${message.type}: ${String(message.text).slice(0, 80)}...`);\n}";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04, kept in parts/23-agent-summarization/runs. Trimmed with "…" and a notice on the slide.
export const outputs: Record<string, Block> = {
  before: text("ก่อน: messages = 21 | tokens ≈ 980"),
  lesson: text("messages หลัง summarize: 6\n- human: Here is a summary of the conversation to date:\n…\n- ai: รับทราบครั้งที่ 9...\n- human: ข้อความเก่าครั้งที่ 10: ฉันคุยเรื่องงานและวางแผนทริป…"),
  probeA: text("messages: 22\nใบแรก: human | ข้อความเก่าครั้งที่ 1: …\nมี summary ไหม: false"),
  err: text("Error: Invalid summarization middleware options:\n✖ Exactly one of fraction, tokens, or messages must be provided\n  → at keep"),
  note: text("#0 [human] (summarization) Here is a summary of the conversation to date:  บริบทที่สำคั…"),
  tokens: text("ก่อน: messages = 21 | tokens ≈ 980\nหลัง: messages = 6 | tokens ≈ 238"),
  kept: text("#1 [ai] รับทราบครั้งที่ 9\n#2 [human] ข้อความเก่าครั้งที่ 10: ฉันคุยเรื่องงานและวางแผน…\n#3 [ai] รับทราบครั้งที่ 10\n#4 [human] สรุปสั้น ๆ ว่าฉันคุยเรื่องอะไรไปบ้าง"),
  probeE: text("เทิร์น 1: messages = 6 | โน้ต = 378 ตัวอักษร\nเทิร์น 2: messages = 6 | โน้ต = 640 ตัวอักษร"),
};
