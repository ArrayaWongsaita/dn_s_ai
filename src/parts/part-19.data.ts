import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 19,
  "slug": "agent-memory",
  "title": "ให้ agent จำบทสนทนา",
  "language": "th",
  "slideCount": 25
};

export const topics: Topics = {
  topics: [
    { id: 'store', section: 'checkpointer: ลิ้นชักเก็บ state', title: 'checkpointer: ลิ้นชักเก็บ state', components: ['checkpointer', 'MemorySaver'] },
    { id: 'key', section: 'thread_id: เลขโต๊ะของบทสนทนา', title: 'thread_id: เลขโต๊ะของบทสนทนา', components: ['config', 'configurable', 'thread_id'] },
  ],
};

// src/lessons/04-memory/21-agent-memory.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 21: Memory ด้วย MemorySaver\n *\n * ปกติ agent ไม่จำอะไรระหว่างการ invoke\n * เมื่อใส่ checkpointer + thread_id agent จะโหลด history ของ thread นั้นกลับมา\n *\n * MemorySaver = เก็บใน RAM\n * - จำได้ระหว่าง invoke ในโปรเซสเดียวกัน\n * - ปิดโปรเซสแล้วหาย (บท 23-24 จะใช้ Postgres)\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: new MemorySaver(),\n});\n\n// thread_id = กุญแจของบทสนทนา ใช้ค่าเดิมเพื่อคุยต่อ\nconst config = { configurable: { thread_id: \"memory-demo-1\" } };\n\nconst first = await agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่อนนท์ จำชื่อนี้ไว้นะ\")] },\n  config,\n);\nconsole.log(\"AI:\", first.messages.at(-1)?.text);\n\n// ไม่ได้ส่ง history มาเอง — checkpointer โหลดให้\nconst second = await agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่ออะไร\")] },\n  config,\n);\nconsole.log(\"AI:\", second.messages.at(-1)?.text);\n\nconsole.log(\"\\nmessages ใน thread นี้:\", second.messages.length);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p19. Trimmed with "…" and a notice on the slide.
export const outputs: Record<string, Block> = {
  lesson: text("AI: ยินดีที่ได้รู้จักครับนนท์ ผมจำชื่อนี้ไว้แล้ว มีอะไรให้ช่วยก็บอกได้เลยครับ\nAI: คุณชื่อนนท์ครับ\n\nmessages ใน thread นี้: 4"),
  probeA: text("first: ได้เลยครับ คุณนนท์ ผมจำชื่อนี้ไว้แล้ว มีอะไรให้ช่วยก็บอกได้เลยครับ\nsecond: ฉันไม่ทราบครับ เพราะคุณยังไม่ได้บอกชื่อให้ฉันรู้\nmessages: 2"),
  probeB: text("first: สวัสดีครับนนท์ ยินดีที่ได้รู้จัก …\nError: Failed to put checkpoint. The passed RunnableConfig is missing a required \"thread_id\" field in its \"configurable\" property. When using a checkpointer, you must pass a \"thread_id\" so the checkpointer knows which conversation thread to persist state for. …"),
  probeC: text("first: ยินดีที่ได้รู้จักครับนนท์ ผมจำชื่อคุณไว้แล้ว มีอะไรให้ช่วยก็บอกได้เลยครับ\nsecond: ฉันไม่ทราบชื่อของคุณครับ เพราะไม่มีข้อมูลชื่อของคุณในการสนทนานี้ …\nmessages: 2"),
  probeD: text("process 1 (save): ได้เลยครับนนท์ จำชื่อไว้แล้ว 😊 …\nprocess 2 (ask): ฉันไม่ทราบชื่อคุณครับ — ในการสนทนานี้ยังไม่มีข้อมูลชื่อของคุณ …\nmessages: 2"),
};
