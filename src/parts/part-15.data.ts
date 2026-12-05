import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 15,
  "slug": "agent-basic",
  "title": "สร้าง agent ตัวแรก",
  "language": "th",
  "slideCount": 30
};

export const topics: Topics = {
  topics: [
    { id: 'createagent', section: 'createAgent: สามชิ้นที่ต้องบอก', title: 'createAgent: สามชิ้นที่ต้องบอก', components: ['model', 'tools', 'systemPrompt'] },
    { id: 'invoke', section: 'agent.invoke: เรียกครั้งเดียว', title: 'agent.invoke: เรียกครั้งเดียว', components: ['messages ที่ส่งเข้า', 'result.messages', 'at(-1).text'] },
  ],
};

// src/lessons/03-agents/17-agent-basic.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 17: Agent พื้นฐานด้วย createAgent\n *\n * Lesson 16 เราเขียน tool loop เอง (invoke → tool_calls → ToolMessage → invoke)\n * createAgent ห่อ loop นั้นให้ เหลือแค่:\n *   - model\n *   - tools\n *   - systemPrompt\n *\n * Agent จะเลือกเองว่าจะเรียก tool กี่ครั้ง วนจนได้คำตอบสุดท้าย\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt:\n    \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ และถ้ามีการคำนวณเลขให้เรียก tool calculate เสมอ\",\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"123 * 45 เท่ากับเท่าไร\")],\n});\n\n// ดูทุก message ใน loop: human → ai(tool_calls) → tool → ai(คำตอบ)\nfor (const message of result.messages) {\n  console.log(`[${message.type}]`, message.text);\n}\n\nconsole.log(\"\\nfinal:\", result.messages.at(-1)?.text);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  lessonFinal: ts(LESSON),
  lessonTrace: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p15. Trimmed with "…".
export const outputs: Record<string, Block> = {
  final: text("final: 123 × 45 = 5,535"),
  trace: text("[human] 123 * 45 เท่ากับเท่าไร\n[ai] \n[tool] {\"expression\":\"123 * 45\",\"result\":5535}\n[ai] 123 × 45 = 5,535"),
  probeA: text("result keys: [ 'messages' ]\nresult.content: undefined\nresult.messages.length: 4"),
  probeC: text("InvalidUpdateError: Expected node \"__start__\" to return an object or an array containing at least one Command object, received string\n\n…Troubleshooting URL…"),
  probeD: text("messages[0]: [human] 123 * 45 เท่ากับเท่าไร\nmessages.at(-1): [ai] 123 × 45 = **5,535**"),
  probeG: text("GraphRecursionError: Recursion limit of 2 reached without hitting a stop condition. You can increase the limit by setting the \"recursionLimit\" config key.\n\n…Troubleshooting URL…"),
};

// Example slides show the output named like their snippet.
outputs.lessonFinal = outputs.final;
outputs.lessonTrace = outputs.trace;
