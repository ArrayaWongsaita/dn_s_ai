import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 20,
  "slug": "agent-threads",
  "title": "หลาย thread และการอ่าน state",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'table', section: 'thread_id: หลายบทสนทนา ลิ้นชักเดียว', title: 'thread_id: หลายบทสนทนา ลิ้นชักเดียว', components: ['config ที่สอง', 'ช่องตาม thread_id'] },
    { id: 'read', section: 'getState: เปิดดู state ของ thread', title: 'getState: เปิดดู state ของ thread', components: ['agent.graph', 'values', 'next'] },
    { id: 'history', section: 'getStateHistory: ทุก checkpoint ของ thread', title: 'getStateHistory: ทุก checkpoint ของ thread', components: ['for await', 'metadata.step'] },
  ],
};

// src/lessons/04-memory/22-agent-threads.ts on the solutions branch, as it is.
// An `Example` reads its output under the listing's own key, so the two slides that show a part of
// this file's run have their own key for the same code.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport type { BaseMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 22: หลาย thread + ตรวจ state\n *\n * thread_id ที่ต่างกัน = บทสนทนาคนละชุด ไม่ปนกัน\n * agent.graph.getState()        → snapshot ล่าสุดของ thread\n * agent.graph.getStateHistory() → checkpoint ทั้งหมด (ใหม่ → เก่า)\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: new MemorySaver(),\n});\n\nconst configA = { configurable: { thread_id: \"user-a\" } };\nconst configB = { configurable: { thread_id: \"user-b\" } };\n\nawait agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่ออลิส\")] },\n  configA,\n);\nawait agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่อบ๊อบ\")] },\n  configB,\n);\n\n// ถามกลับคนละ thread → ต้องได้ชื่อคนละคน\nconst askA = await agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่ออะไร\")] },\n  configA,\n);\nconst askB = await agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่ออะไร\")] },\n  configB,\n);\n\nconsole.log(\"thread A:\", askA.messages.at(-1)?.text);\nconsole.log(\"thread B:\", askB.messages.at(-1)?.text);\n\n// ---------- ตรวจ state ของ thread A ----------\nconst state = await agent.graph.getState(configA);\nconst messages = state.values.messages as BaseMessage[];\nconsole.log(\"\\nthread A มี\", messages.length, \"messages\");\n\n// ---------- ดู checkpoint history ----------\nconsole.log(\"checkpoints ของ thread A:\");\nfor await (const snapshot of agent.graph.getStateHistory(configA)) {\n  console.log(\"- step:\", snapshot.metadata?.step, \"| next:\", snapshot.next);\n}\n";
// src/probe/p20/probe-f-read-state.ts — โค้ดทดลอง (ไม่อยู่ใน repo), as it is.
const READ_STATE = "import { HumanMessage } from \"@langchain/core/messages\";\nimport type { AIMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * probe F: อ่านคำตอบล่าสุดจาก state (ไม่ต้อง invoke อีก) + จับเวลาเทียบกับ invoke\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: new MemorySaver(),\n});\n\nconst a = { configurable: { thread_id: \"user-a\" } };\n\nconst t0 = Date.now();\nawait agent.invoke({ messages: [new HumanMessage(\"ฉันชื่ออลิส แล้ว 2+3 เป็นเท่าไร\")] }, a);\nconst tInvoke = Date.now() - t0;\n\nconst t1 = Date.now();\nconst state = await agent.graph.getState(a);\nconst tState = Date.now() - t1;\n\nconst last = state.values.messages.at(-1) as AIMessage;\nconsole.log(\"คำตอบล่าสุดของ user-a:\", last.text);\nconsole.log(\"next:\", JSON.stringify(state.next), \"| step:\", state.metadata?.step);\nconsole.log(\"messages ใน thread:\", state.values.messages.length);\nconsole.log(\"invoke:\", tInvoke, \"ms | getState:\", tState, \"ms\");\n";
// src/probe/p20/probe-g-history-array.ts — โค้ดทดลอง (ไม่อยู่ใน repo), as it is.
const HISTORY_ARRAY = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * probe G: เก็บ checkpoint ทั้งหมดของ thread ลง array แล้วอ่าน\n * ใบแรกที่ได้คือใบไหน ใบสุดท้ายคือใบไหน\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: new MemorySaver(),\n});\n\nconst a = { configurable: { thread_id: \"user-a\" } };\n\nawait agent.invoke({ messages: [new HumanMessage(\"ฉันชื่ออลิส\")] }, a);\nawait agent.invoke({ messages: [new HumanMessage(\"2+3 เป็นเท่าไร\")] }, a);\n\nconst snapshots = [];\nfor await (const snapshot of agent.graph.getStateHistory(a)) {\n  snapshots.push(snapshot);\n}\n\nconsole.log(\"checkpoint ทั้งหมด:\", snapshots.length);\nconsole.log(\"ใบแรกที่ได้ next:\", JSON.stringify(snapshots[0].next));\nconsole.log(\"ใบแรกที่ได้ step:\", snapshots[0].metadata?.step);\nconsole.log(\"ใบสุดท้ายที่ได้ step:\", snapshots.at(-1)?.metadata?.step);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  threads: ts(LESSON),
  count: ts(LESSON),
  readState: ts(READ_STATE),
  historyArray: ts(HISTORY_ARRAY),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 22 and src/probe/p20 (probes A, C, F, G, H). A cut run keeps "…" and
// its slide carries a notice saying which part was cut.
export const outputs: Record<string, Block> = {
  threads: text("thread A: คุณชื่ออลิสค่ะ 😊\nthread B: คุณชื่อบ๊อบครับ 😊\n…"),
  count: text("…\nthread A มี 4 messages\n…"),
  probeA: text("ถามใน thread shared-1: คุณชื่อ **อลิส** ครับ"),
  probeH: text("รอบ 2: ฉันไม่ทราบชื่อของคุณค่ะ เพราะยังไม่มีข้อมูลส่วนนี้ในบทสนทนา …\nmessages ในรอบ 2: 2"),
  readState: text("คำตอบล่าสุดของ user-a: สวัสดีครับอลิส 2 + 3 = 5 ครับ\nnext: [] | step: 3\nmessages ใน thread: 4\ninvoke: 3005 ms | getState: 3 ms"),
  probeC1: text("อ่านถูกชั้น: 2 messages\nstate.messages: undefined"),
  probeC2: text("values ของ thread ที่พิมพ์ผิด: {}\nTypeError: Cannot read properties of undefined (reading 'length')\n…"),
  lessonHistory: text("…\ncheckpoints ของ thread A:\n- step: 4 | next: []\n- step: 3 | next: [ 'model_request' ]\n- step: 2 | next: [ '__start__' ]\n- step: 1 | next: []\n- step: 0 | next: [ 'model_request' ]\n- step: -1 | next: [ '__start__' ]"),
  historyArray: text("checkpoint ทั้งหมด: 8\nใบแรกที่ได้ next: []\nใบแรกที่ได้ step: 6\nใบสุดท้ายที่ได้ step: -1"),
};
