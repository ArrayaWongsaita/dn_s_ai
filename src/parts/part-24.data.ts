import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 24,
  "slug": "tool-retry",
  "title": "ให้ tool ที่ล้มเหลวลองใหม่เอง",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'retry', section: 'retry เกิดตรงไหน', title: 'retry เกิดตรงไหน', components: ['middleware: [...]', 'wrapToolCall', 'throw'] },
    { id: 'timing', section: 'กี่ครั้ง และรอนานแค่ไหน', title: 'กี่ครั้ง และรอนานแค่ไหน', components: ['maxRetries', 'initialDelayMs', 'backoffFactor', 'maxDelayMs', 'jitter'] },
    { id: 'filter', section: 'error ไหนควรลองใหม่', title: 'error ไหนควรลองใหม่', components: ['retryOn', 'tools', 'onFailure'] },
  ],
};

// src/lessons/05-middleware/27-agent-tool-retry.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, tool, toolRetryMiddleware } from \"langchain\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 27: toolRetryMiddleware\n *\n * tool ที่เรียก external API อาจล้มเหลวชั่วคราว\n * middleware นี้ retry ให้อัตโนมัติด้วย exponential backoff\n *\n * ตัวอย่างนี้ tool จะ fail 2 ครั้งแรก แล้วสำเร็จครั้งที่ 3\n */\n\nlet attempts = 0;\n\nconst flakyTool = tool(\n  async ({ query }) => {\n    attempts += 1;\n\n    if (attempts < 3) {\n      throw new Error(`network error (attempt ${attempts})`);\n    }\n\n    return { query, data: \"ผลการค้นหาตัวอย่าง\" };\n  },\n  {\n    name: \"flaky_lookup\",\n    description: \"ค้นหาข้อมูลจากระบบที่บางครั้งล้มเหลวชั่วคราว\",\n    schema: z.object({ query: z.string() }),\n  },\n);\n\nconst retryMiddleware = toolRetryMiddleware({\n  maxRetries: 3,\n  initialDelayMs: 50,\n  jitter: false,\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [flakyTool],\n  systemPrompt: \"ใช้ tool flaky_lookup ทุกครั้งที่ถูกขอให้ค้นหา\",\n  middleware: [retryMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"ช่วยค้นหา hello ให้หน่อย\")],\n});\n\nconsole.log(\"attempts ที่ tool ถูกเรียก:\", attempts);\nconsole.log(\"AI:\", result.messages.at(-1)?.text);";
// src/probe/p24/b-return-error.ts — โค้ดทดลอง (ไม่อยู่ใน repo), as it is.
const PROBE_B = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, tool, toolRetryMiddleware } from \"langchain\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * probe B: tool \"จับ error เองแล้วคืน object\" แทนการโยน error\n * middleware ไม่เห็นความล้มเหลว → ไม่มีการลองใหม่เลย\n */\n\nlet attempts = 0;\n\nconst lookupTool = tool(\n  async ({ query }) => {\n    attempts += 1;\n    // จับ error เองแล้วคืนค่าปกติ — ไม่ throw\n    return { ok: false, error: \"network error\" };\n  },\n  {\n    name: \"flaky_lookup\",\n    description: \"ค้นหาข้อมูลจากระบบที่บางครั้งล้มเหลวชั่วคราว\",\n    schema: z.object({ query: z.string() }),\n  },\n);\n\nconst agent = createAgent({\n  model: llm,\n  tools: [lookupTool],\n  systemPrompt: \"เรียก tool flaky_lookup แค่ครั้งเดียว แล้วสรุปผลให้ผู้ใช้\",\n  middleware: [toolRetryMiddleware({ maxRetries: 3, initialDelayMs: 50, jitter: false })],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"ช่วยค้นหา hello ให้หน่อย\")],\n});\n\nconsole.log(\"attempts ที่ tool ถูกเรียก:\", attempts);\nconsole.log(\"tool messages:\", result.messages.filter((m) => m.type === \"tool\").length);\nconsole.log(\"AI:\", result.messages.at(-1)?.text?.slice(0, 120));";
// src/probe/p24/c-attempts.ts — โค้ดทดลอง (ไม่อยู่ใน repo), as it is.
const PROBE_C = "import type { ToolMessage } from \"@langchain/core/messages\";\nimport { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, tool, toolRetryMiddleware } from \"langchain\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * probe C: maxRetries: 2 = ลองใหม่ 2 ครั้ง (รวมเป็น 3 ครั้ง) ต่อ 1 ใบเบิก\n * 1) tool ล้มเหลวทุกครั้ง, system บอกให้เรียกครั้งเดียว → tool ถูกเรียก 3 ครั้ง\n * 2) system สั่งให้ขอ tool ใหม่อีก 2 ครั้ง → 3 ครั้งต่อใบเบิก × 3 ใบ = 9 ครั้ง\n */\n\nfunction makeTool() {\n  let attempts = 0;\n  const deadTool = tool(\n    async () => {\n      attempts += 1;\n      throw new Error(`network error (attempt ${attempts})`);\n    },\n    {\n      name: \"flaky_lookup\",\n      description: \"ค้นหาข้อมูลจากระบบที่บางครั้งล้มเหลวชั่วคราว\",\n      schema: z.object({ query: z.string() }),\n    },\n  );\n  return { deadTool, count: () => attempts };\n}\n\nconst retry = toolRetryMiddleware({ maxRetries: 2, initialDelayMs: 50, jitter: false });\nconst question = { messages: [new HumanMessage(\"ช่วยค้นหา hello ให้หน่อย\")] };\n\n// ---------- 1) โมเดลเรียก tool ครั้งเดียว ----------\n{\n  const { deadTool, count } = makeTool();\n  const agent = createAgent({\n    model: llm,\n    tools: [deadTool],\n    systemPrompt: \"เรียก tool flaky_lookup แค่ครั้งเดียว ถ้าล้มเหลวให้บอกผู้ใช้ตรง ๆ\",\n    middleware: [retry],\n  });\n  const result = await agent.invoke(question);\n  const failed = result.messages.find((m) => m.type === \"tool\") as ToolMessage;\n  console.log(\"[1] attempts ที่ tool ถูกเรียก:\", count());\n  console.log(\"[1] tool messages:\", result.messages.filter((m) => m.type === \"tool\").length);\n  console.log(\"[1] ai messages:\", result.messages.filter((m) => m.type === \"ai\").length);\n  console.log(\"[1] ข้อความที่ครัวได้:\", failed.text);\n  console.log(\"[1] status:\", failed.status);\n}\n\n// ---------- 2) system prompt สั่งให้ขอ tool ใหม่เองหลังได้ error ----------\n{\n  const { deadTool, count } = makeTool();\n  const agent = createAgent({\n    model: llm,\n    tools: [deadTool],\n    systemPrompt:\n      \"ถ้า tool flaky_lookup ล้มเหลว ให้ขอ tool flaky_lookup ใหม่อีก 2 ครั้งก่อนสรุปผลให้ผู้ใช้\",\n    middleware: [retry],\n  });\n  const result = await agent.invoke(question);\n  console.log(\"[2] attempts ที่ tool ถูกเรียก:\", count());\n  console.log(\"[2] tool messages:\", result.messages.filter((m) => m.type === \"tool\").length);\n  console.log(\"[2] ai messages:\", result.messages.filter((m) => m.type === \"ai\").length);\n}";
// src/probe/p24/d-retryon-onfailure.ts — โค้ดทดลอง (ไม่อยู่ใน repo), as it is.
const PROBE_D = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, tool, toolRetryMiddleware } from \"langchain\";\nimport z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * probe D: เลือก error ที่ควรลองใหม่ (retryOn) และจบอย่างไรเมื่อหมดสิทธิ์ (onFailure)\n * 1) error ถาวร + retryOn ค่าเริ่มต้น → ลองใหม่ทั้งที่ไม่มีทางสำเร็จ\n * 2) retryOn กรองเฉพาะ NetworkError → error ถาวรล้มเลิกทันที\n * 3) onFailure: \"error\" → โยน error ออกมา ไม่คืน tool message\n */\n\nclass AuthError extends Error {\n  name = \"AuthError\";\n}\n\nfunction makeTool() {\n  let attempts = 0;\n  const tool1 = tool(\n    async () => {\n      attempts += 1;\n      throw new AuthError(\"API key ไม่ถูกต้อง\");\n    },\n    {\n      name: \"flaky_lookup\",\n      description: \"ค้นหาข้อมูลจากระบบที่บางครั้งล้มเหลวชั่วคราว\",\n      schema: z.object({ query: z.string() }),\n    },\n  );\n  return { tool1, count: () => attempts };\n}\n\nconst once = \"เรียก tool flaky_lookup แค่ครั้งเดียว ถ้าล้มเหลวให้บอกผู้ใช้ตรง ๆ\";\nconst question = { messages: [new HumanMessage(\"ช่วยค้นหา hello ให้หน่อย\")] };\n\n// ---------- 1) retryOn ค่าเริ่มต้น ----------\n{\n  const { tool1, count } = makeTool();\n  const agent = createAgent({\n    model: llm,\n    tools: [tool1],\n    systemPrompt: once,\n    middleware: [toolRetryMiddleware({ maxRetries: 2, initialDelayMs: 50, jitter: false })],\n  });\n  await agent.invoke(question);\n  console.log(\"[1] retryOn ค่าเริ่มต้น → attempts:\", count());\n}\n\n// ---------- 2) retryOn กรองเฉพาะ NetworkError ----------\n{\n  const { tool1, count } = makeTool();\n  const agent = createAgent({\n    model: llm,\n    tools: [tool1],\n    systemPrompt: once,\n    middleware: [\n      toolRetryMiddleware({\n        maxRetries: 2,\n        initialDelayMs: 50,\n        jitter: false,\n        retryOn: (error) => error.name === \"NetworkError\",\n      }),\n    ],\n  });\n  await agent.invoke(question);\n  console.log(\"[2] retryOn (NetworkError เท่านั้น) → attempts:\", count());\n}\n\n// ---------- 3) onFailure: \"error\" ----------\n{\n  const { tool1, count } = makeTool();\n  const agent = createAgent({\n    model: llm,\n    tools: [tool1],\n    systemPrompt: once,\n    middleware: [\n      toolRetryMiddleware({ maxRetries: 2, initialDelayMs: 50, jitter: false, onFailure: \"error\" }),\n    ],\n  });\n  try {\n    await agent.invoke(question);\n    console.log(\"[3] ไม่มี error\");\n  } catch (error) {\n    console.log(\"[3] onFailure: \\\"error\\\" → attempts:\", count());\n    console.log(\"[3] โยนออกมา:\", `${(error as Error).name}: ${(error as Error).message}`);\n  }\n}";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  probeB: ts(PROBE_B),
  probeC: ts(PROBE_C),
  probeC1End: ts(PROBE_C),
  probeC2: ts(PROBE_C),
  probeD1: ts(PROBE_D),
  probeD2: ts(PROBE_D),
  probeD3: ts(PROBE_D),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and four probes written for this Part (src/probe/p24/, not on the solutions branch).
// Each line is what the program printed; nothing is retyped.
export const outputs: Record<string, Block> = {
  lesson: text("attempts ที่ tool ถูกเรียก: 3\nAI: ค้นหาเรียบร้อยแล้วครับ ✅"),
  probeB: text("attempts ที่ tool ถูกเรียก: 1\ntool messages: 1"),
  probeC: text("[1] attempts ที่ tool ถูกเรียก: 3\n[1] tool messages: 1\n[1] ai messages: 2"),
  probeC1End: text("[1] ข้อความที่ครัวได้: Tool 'flaky_lookup' failed after 3 attempts with Error\n[1] status: error"),
  probeC2: text("[2] attempts ที่ tool ถูกเรียก: 9\n[2] tool messages: 3"),
  probeD1: text("[1] retryOn ค่าเริ่มต้น → attempts: 3"),
  probeD2: text("[2] retryOn (NetworkError เท่านั้น) → attempts: 1"),
  probeD3: text("[3] onFailure: \"error\" → attempts: 3\n[3] โยนออกมา: AuthError: API key ไม่ถูกต้อง"),
};
