import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 27,
  "slug": "custom-middleware",
  "title": "เขียน middleware ของเราเอง",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'gate', section: 'createMiddleware: ด่านที่เราเขียนเอง', title: 'createMiddleware: ด่านที่เราเขียนเอง', tagline: 'โค้ดในด่านเป็นของเรา', components: ['name', 'hook', 'middleware array'] },
    { id: 'wrap', section: 'wrapModelCall: ห่อการเรียกโมเดล', title: 'wrapModelCall: ห่อการเรียกโมเดล', tagline: 'ได้ใบสั่งก่อนใคร ได้ AIMessage ก่อนใคร', components: ['request', 'handler', 'systemMessage', 'wrapToolCall'] },
    { id: 'point', section: 'hook แบบจุด: 4 จังหวะ', title: 'hook แบบจุด: 4 จังหวะ', tagline: 'ไม่ต้องเปิดประตู แค่ไปยืนตรงจุดนั้น', components: ['beforeAgent/afterAgent', 'beforeModel/afterModel', 'state'] },
    { id: 'order', section: 'หลายด่านซ้อนกัน', title: 'หลายด่านซ้อนกัน', tagline: 'ก่อนเรียงตามลิสต์ หลังย้อนกลับ', components: ['ลำดับใน array', 'before/after', 'wrap ซ้อน'] },
  ],
};

// src/lessons/05-middleware/30-agent-custom-middleware.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 30: Custom middleware\n *\n * middleware = hook ที่แทรกเข้าไปใน agent loop\n * ตัวอย่างนี้ใช้ wrapModelCall เพื่อ log ทุกครั้งก่อนเรียกโมเดล\n *\n * hook อื่นที่ใช้บ่อย:\n * - beforeModel  → ปรับ prompt / ตัดข้อความก่อนเรียกโมเดล\n * - afterModel   → ตรวจคำตอบ / guardrail\n * - wrapToolCall → ดัก/แก้ arguments ก่อนรัน tool\n */\n\nconst auditMiddleware = createMiddleware({\n  name: \"audit\",\n  wrapModelCall: async (request, handler) => {\n    console.log(\n      `[audit] กำลังเรียกโมเดล (messages: ${request.messages.length})`,\n    );\n    return handler(request);\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  middleware: [auditMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"สวัสดี ตอบสั้น ๆ ว่า hello\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);";

// Probes written for this Part: repo src/probe/p27/. As they are; slides label them "โค้ดทดลอง (ไม่อยู่ใน repo)".
const PROBED = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Probe D: สร้าง middleware ไว้แล้ว แต่ลืมใส่ในช่อง middleware ของ createAgent\n */\n\nlet hookCalls = 0;\n\nconst auditMiddleware = createMiddleware({\n  name: \"audit\",\n  wrapModelCall: async (request, handler) => {\n    hookCalls += 1;\n    console.log(`[audit] messages: ${request.messages.length}`);\n    return handler(request);\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  // ลืม: middleware: [auditMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"สวัสดี ตอบสั้น ๆ ว่า hello\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);\nconsole.log(\"hook ถูกเรียก:\", hookCalls, \"ครั้ง\");";
const PROBEF = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Probe F (ไม่ใช่ข้อผิด): wrapModelCall ไม่ได้แค่ดู แต่แก้ใบสั่งก่อนส่งได้\n * handler({ ...request, systemMessage }) = ส่งใบสั่งที่เขียนใหม่เข้าครัว\n */\n\nconst politeMiddleware = createMiddleware({\n  name: \"polite\",\n  wrapModelCall: async (request, handler) => {\n    const before = request.systemMessage.text;\n    const after = request.systemMessage.concat(\n      \"\\nลงท้ายทุกคำตอบด้วยคำว่า ขอบคุณที่ใช้บริการ\",\n    );\n    console.log(\"[polite] system เดิม:\", before);\n    console.log(\"[polite] system ใหม่: + ลงท้ายด้วย ขอบคุณที่ใช้บริการ\");\n    return handler({ ...request, systemMessage: after });\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  middleware: [politeMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"สวัสดี ตอบสั้น ๆ ว่า hello\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);";
const PROBEI = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe I (ไม่ใช่ข้อผิด): wrapToolCall — ด่านเดียวกันแต่ห่อการรัน tool\n * request.toolCall = ใบเบิกที่โมเดลเขียน, request.tool = tool ที่จะรัน\n */\n\nconst auditMiddleware = createMiddleware({\n  name: \"audit\",\n  wrapToolCall: async (request, handler) => {\n    console.log(\n      `[audit] จะรัน tool ${request.toolCall.name} args=${JSON.stringify(request.toolCall.args)}`,\n    );\n    const message = await handler(request);\n    console.log(`[audit] tool ตอบ: ${String(message.content)}`);\n    return message;\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"ใช้ tool calculate เมื่อต้องคำนวณเลข\",\n  middleware: [auditMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"123 * 45 เท่ากับเท่าไร\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);";
const PROBEE = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe E (ไม่ใช่ข้อผิด): wrapModelCall ถูกเรียกกี่ครั้งในงานที่มี tool\n * 1 invoke ที่ต้องใช้ tool = agent เรียกโมเดล 2 ครั้ง → ด่านผ่าน 2 รอบ\n */\n\nlet round = 0;\n\nconst auditMiddleware = createMiddleware({\n  name: \"audit\",\n  wrapModelCall: async (request, handler) => {\n    round += 1;\n    const response = await handler(request);\n    const asked = response.tool_calls?.length ?? 0;\n    console.log(`[audit] รอบ ${round}: ${request.messages.length} ใบ → ขอ tool ${asked}`);\n    return response;\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"ใช้ tool calculate เมื่อต้องคำนวณเลข\",\n  middleware: [auditMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"123 * 45 เท่ากับเท่าไร\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);\nconsole.log(\"messages ทั้งหมด:\", result.messages.length);";
const PROBEG = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent, createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe G (ไม่ใช่ข้อผิด): hook แบบจุด 4 ตัว ทำงานเมื่อไร\n * beforeAgent/afterAgent = ครั้งเดียวต่อ 1 invoke\n * beforeModel/afterModel = ทุกครั้งที่เรียกโมเดล\n */\n\nconst pointMiddleware = createMiddleware({\n  name: \"points\",\n  beforeAgent: () => console.log(\"[points] beforeAgent\"),\n  beforeModel: (state) =>\n    console.log(`[points] beforeModel ${state.messages.length} ใบ`),\n  afterModel: (state) =>\n    console.log(`[points] afterModel ${state.messages.at(-1)?.type}`),\n  afterAgent: () => console.log(\"[points] afterAgent\"),\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"ใช้ tool calculate เมื่อต้องคำนวณเลข\",\n  middleware: [pointMiddleware],\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"123 * 45 เท่ากับเท่าไร\")],\n});\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  probeD: ts(PROBED),
  probeF: ts(PROBEF),
  probeI: ts(PROBEI),
  probeE: ts(PROBEE),
  probeG: ts(PROBEG),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04, kept in parts/27-custom-middleware/runs. Nothing typed by hand.
// Slots that show a library error carry a notice: the text is langchain 1.6.9's and may differ in another version.
export const outputs: Record<string, Block> = {
  lesson: text("[audit] กำลังเรียกโมเดล (messages: 1)\nAI: hello"),
  probeA: text("[audit] กำลังเรียกโมเดล (messages: 1)\nthrow แล้ว: MiddlewareError\nInvalid response from \"wrapModelCall\" in middleware \"audit\": expected AIMessage or Command, got undefined"),
  probeB: text("[audit] messages: 1\nthrow แล้ว: MiddlewareError\nCannot read properties of undefined (reading 'tools')"),
  probeC: text("[audit] โมเดลตอบแล้ว 2\nthrow แล้ว: TypeError\nhandler is not a function"),
  probeD: text("AI: hello\nhook ถูกเรียก: 0 ครั้ง"),
  probeE: text("[audit] รอบ 1: 1 ใบ → ขอ tool 1\n[audit] รอบ 2: 3 ใบ → ขอ tool 0\nAI: 123 × 45 = **5,535** ครับ\nmessages ทั้งหมด: 4"),
  probeF: text("[polite] system เดิม: คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\n[polite] system ใหม่: + ลงท้ายด้วย ขอบคุณที่ใช้บริการ\nAI: hello ขอบคุณที่ใช้บริการ"),
  probeG: text("[points] beforeAgent\n[points] beforeModel 1 ใบ\n[points] afterModel ai\n[points] beforeModel 3 ใบ\n[points] afterModel ai\n[points] afterAgent\nAI: 123 × 45 = **5,535** ครับ"),
  probeH: text("[outer] beforeModel\n[inner] beforeModel\n[outer] ก่อนเรียก handler\n[inner] ก่อนเรียก handler\n[inner] หลัง handler ตอบแล้ว\n[outer] หลัง handler ตอบแล้ว\n[inner] afterModel\n[outer] afterModel\nAI: hello"),
  probeI: text("[audit] จะรัน tool calculate args={\"a\":123,\"b\":45,\"operator\":\"*\"}\n[audit] tool ตอบ: {\"expression\":\"123 * 45\",\"result\":5535}\nAI: 123 × 45 = **5,535**"),
};
