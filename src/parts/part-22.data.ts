import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 22,
  "slug": "agent-context",
  "title": "ให้ agent รู้ว่ากำลังรับใช้ใคร",
  "language": "th",
  "slideCount": 26
};

export const topics: Topics = {
  topics: [
    { id: 'context', section: 'context: การ์ดของรอบนี้', title: 'context: การ์ดของรอบนี้', components: ['context', 'messages', 'การ์ด'] },
    { id: 'use', section: 'ส่งและอ่าน context', title: 'ส่งและอ่าน context', components: ['contextSchema', 'context', 'runtime.context', 'ToolRuntime'] },
    { id: 'notmemory', section: 'context ไม่ใช่ memory', title: 'context ไม่ใช่ memory', components: ['checkpointer', 'state', 'per-run'] },
  ],
};

// src/lessons/04-memory/25-agent-context.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, tool } from \"langchain\";\nimport type { ToolRuntime } from \"langchain\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 25: contextSchema + runtime.context\n *\n * context = ข้อมูลประกอบการเรียก \"ครั้งนั้น\" (per-run)\n * ไม่ได้เก็บใน history และไม่ปนกับ memory\n *\n * tool อ่าน context ได้ผ่าน ToolRuntime (typed)\n */\n\nconst userContextSchema = z.object({\n  userId: z.string(),\n  plan: z.enum([\"free\", \"pro\"]),\n});\n\nconst getUserProfile = tool(\n  async (_input, runtime: ToolRuntime<unknown, typeof userContextSchema>) => {\n    // runtime.context ได้ type { userId: string; plan: \"free\" | \"pro\" } จาก schema\n    const { userId, plan } = runtime.context;\n    return JSON.stringify({ userId, plan });\n  },\n  {\n    name: \"get_user_profile\",\n    description: \"อ่านข้อมูลผู้ใช้ปัจจุบันจาก runtime context\",\n    schema: z.object({}),\n  },\n);\n\nconst agent = createAgent({\n  model: llm,\n  tools: [getUserProfile],\n  systemPrompt:\n    \"คุณเป็นผู้ช่วยภาษาไทย ใช้ tool get_user_profile เมื่อถูกถามข้อมูลผู้ใช้\",\n  contextSchema: userContextSchema,\n});\n\n// ส่ง context ไปพร้อม invocation (ไม่ใช่ใน messages)\nconst result = await agent.invoke(\n  { messages: [new HumanMessage(\"ข้อมูลผู้ใช้ปัจจุบันคืออะไร\")] },\n  { context: { userId: \"u-123\", plan: \"pro\" } },\n);\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p22. Trimmed with "…" and a notice on the slide.
export const outputs: Record<string, Block> = {
  lesson: text("AI: ข้อมูลผู้ใช้ปัจจุบันมีดังนี้ครับ\n\n- **รหัสผู้ใช้ (userId):** u-123\n- **แพ็กเกจ (plan):** pro\n\nต้องการให้ตรวจสอบหรือแสดงข้อมูลอื่นเพิ่มเติมไหมครับ?"),
  probeF: text("Error: [\n  {\n    \"expected\": \"string\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      \"userId\"\n    ],\n    \"message\": \"Invalid input: expected string, received undefined\"\n  },\n  …\n]"),
  probeA2: text("AI: ข้อมูลผู้ใช้ปัจจุบันมีดังนี้:\n\n- **รหัสผู้ใช้ (userId):** u-123\n- **แพ็กเกจ (plan):** gold\n\nหากต้องการให้ช่วยอะไรเพิ่มเติมจากข้อมูลนี้ แจ้งได้เลยครับ"),
  probeE: text("run 1 (u-123/pro): ข้อมูลผู้ใช้ปัจจุบันมีดังนี้ครับ\n- **รหัสผู้ใช้ (userId):** u-123\n- **แพ็กเกจ (plan):** pro\n…\nrun 2 (u-999/free): ข้อมูลผู้ใช้ปัจจุบันมีดังนี้ครับ\n- **User ID:** u-999\n- **แผนการใช้งาน (Plan):** free (ฟรี)\n…"),
  probeB: text("first: นี่คือข้อมูลผู้ใช้ปัจจุบันครับ: …\nfirst messages: 4\nsecond Error: [\n  …\n    \"path\": [\n      \"userId\"\n    ],\n    \"message\": \"Invalid input: expected string, received undefined\"\n  },\n  …\n]"),
  probeC: text("AI: ฉันไม่สามารถดูข้อมูลแพ็กเกจของคุณได้นะคะ เพราะไม่มีข้อมูลบัญชี/ระบบของคุณที่นี่\nช่วยบอกชื่อแพลตฟอร์มหรือบริการที่ใช้อยู่ (เช่น มือถือ, อินเทอร์เน็ต, ChatGPT) แล้วฉันจะช่วยเช็กวิธีดูให้ค่ะ"),
};
