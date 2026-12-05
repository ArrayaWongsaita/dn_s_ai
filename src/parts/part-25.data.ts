import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 25,
  "slug": "call-limit",
  "title": "เพดานการเรียกโมเดล",
  "language": "th",
  "slideCount": 30
};

export const topics: Topics = {
  topics: [
    { id: 'call', section: 'หนึ่งการเรียกโมเดล', title: 'หนึ่งการเรียกโมเดล', tagline: 'ทุกเที่ยวที่ไปถามครัวคือหนึ่งครั้ง', components: ['model call', 'tool', '2 เที่ยว'] },
    { id: 'run', section: 'runLimit: เพดานต่อหนึ่งครั้ง', title: 'runLimit: เพดานต่อหนึ่งครั้ง', tagline: 'ให้กี่เที่ยวต่อการเรียก agent หนึ่งครั้ง', components: ['runLimit', 'exitBehavior end', 'exitBehavior error'] },
    { id: 'thread', section: 'threadLimit: เพดานทั้งบทสนทนา', title: 'threadLimit: เพดานทั้งบทสนทนา', tagline: 'นับข้ามหลายคำถามในโต๊ะเดียว', components: ['threadLimit', 'checkpointer + thread_id'] },
  ],
};

// src/lessons/05-middleware/28-agent-call-limit.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, modelCallLimitMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 28: modelCallLimitMiddleware\n *\n * กัน agent วนเรียกโมเดลไม่จบ (และกันค่าใช้จ่ายบานปลาย)\n *\n * runLimit  = จำนวน model call สูงสุดต่อ 1 invocation\n * exitBehavior:\n *   \"end\"   → หยุดอย่างสุภาพ\n *   \"error\" → โยน error\n *\n * ตัวอย่าง: runLimit = 1 ทำให้ agent เรียก tool ได้\n * แต่ไม่มีโควตาสำหรับเรียกโมเดลรอบสองเพื่อสรุปคำตอบ\n */\n\nconst limitMiddleware = modelCallLimitMiddleware({\n  runLimit: 1,\n  exitBehavior: \"end\",\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"ใช้ tool calculate เมื่อต้องคำนวณเลข\",\n  middleware: [limitMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"123 * 45 เท่ากับเท่าไร\")],\n});\n\nconsole.log(\"messages:\");\nfor (const message of result.messages) {\n  console.log(`- ${message.type}: ${String(message.text).slice(0, 80)}`);\n}\n\nconsole.log(\"\\nหมายเหตุ: ไม่มีคำตอบสุดท้าย เพราะโควตา model call หมดก่อน\");";

// Probe D, written for this Part: not in the repo. The slide marks it as a test program.
const PROBE_D = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent, modelCallLimitMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Probe D: runLimit รีเซ็ตทุก invoke แต่ threadLimit นับข้าม invoke\n * ตั้ง runLimit: 1, threadLimit: 2, checkpointer\n * สองเทิร์นแรกผ่าน (run ละ 1 call) เทิร์นที่ 3 ถูก threadLimit ตัด\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"ตอบสั้น ๆ\",\n  middleware: [\n    modelCallLimitMiddleware({\n      runLimit: 1,\n      threadLimit: 2,\n      exitBehavior: \"end\",\n    }),\n  ],\n  checkpointer: new MemorySaver(),\n});\n\nconst config = { configurable: { thread_id: \"probe-run-vs-thread\" } };\n\nfor (const turn of [1, 2, 3]) {\n  const result = await agent.invoke(\n    { messages: [new HumanMessage(`ทักทายครั้งที่ ${turn}`)] },\n    config,\n  );\n  console.log(`turn ${turn}: ${result.messages.at(-1)?.text}`);\n}";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON), probeD: ts(PROBE_D) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. probe-a/b/c/d are probes written for this Part (not in the repo).
// Outputs cut from a longer run carry "…" and a notice on the slide.
export const outputs: Record<string, Block> = {
  probeA2: text("…\n- human: 123 * 45 เท่ากับเท่าไร\n- ai: \n- tool: {\"expression\":\"123 * 45\",\"result\":5535}\n- ai: 123 × 45 = **5,535** ครับ"),
  lesson: text("…\n- tool: {\"expression\":\"123 * 45\",\"result\":5535}\n- ai: Model call limits exceeded: run level call limit reached with 1 model calls"),
  probeA: text("=== runLimit: 1 ===\n- ai: Model call limits exceeded: run level call limit reached with 1 model calls\n…\n=== runLimit: 2 ===\n- ai: 123 × 45 = **5,535** ครับ"),
  probeB: text("ชื่อ error: ModelCallLimitMiddlewareError\nข้อความ: Model call limits exceeded: run level call limit reached with 1 model calls\nโปรแกรมไปต่อได้ เพราะเราดักไว้"),
  probeC: text("=== checkpointer: true ===\nturn 1: สวัสดีครับ! 😊\nturn 2: Model call limits exceeded: thread level call limit reached with 1 model calls\n\n=== checkpointer: false ===\nturn 1: สวัสดี 👋 (ทักทายครั้งที่ 1)\nturn 2: สวัสดีครับ (ครั้งที่ 2) 👋 มีอะไรให้ช่วยไหมครับ"),
  probeD: text("turn 1: สวัสดีครับ! 😊\nturn 2: สวัสดีครั้งที่ 2 ครับ 😊\nturn 3: Model call limits exceeded: thread level call limit reached with 2 model calls"),
};
