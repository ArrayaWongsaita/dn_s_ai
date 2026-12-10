import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 16,
  "slug": "agent-multi-tool",
  "title": "หลาย tool ให้ agent เลือกเอง",
  "language": "th",
  "slideCount": 24
};

export const topics: Topics = {
  topics: [
    { id: 'choice', section: 'สองบัตร: ใครเป็นคนเลือก', title: 'สองบัตร: ใครเป็นคนเลือก', components: ['สามอย่างบนบัตร', 'โค้ดของบัตร', 'tools array', 'คำใบ้ systemPrompt'] },
    { id: 'trace', section: 'อ่านร่องรอย: result.messages', title: 'อ่านร่องรอย: result.messages', components: ['type กับ text', 'guard AIMessage.isInstance'] },
  ],
};

// src/lessons/03-agents/18-agent-multi-tool.ts on the solutions branch, as it is.
const LESSON = "import { AIMessage, HumanMessage } from \"@langchain/core/messages\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\nimport { weatherTool } from \"../../tools/weather.langchain.js\";\n\n/**\n * Lesson 18: Agent หลาย tools\n *\n * เพิ่ม tool ตัวที่สอง แล้วปล่อยให้ agent ตัดสินใจเองว่าจะเรียกตัวไหน\n * - get_weather → ข้อมูลอากาศ\n * - calculate   → คำนวณเลข\n *\n * สังเกต: เราไม่ต้องเขียน if/else เลือก tool เอง\n * โมเดลอ่าน description + schema ของแต่ละ tool แล้วเลือก\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: [weatherTool, calculateTool],\n  systemPrompt: [\n    \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n    \"ใช้ get_weather เมื่อถามอากาศ\",\n    \"ใช้ calculate เมื่อต้องคำนวณเลข\",\n  ].join(\"\\n\"),\n});\n\nconst result = await agent.invoke({\n  messages: [\n    new HumanMessage(\n      \"วันนี้อากาศที่กรุงเทพฯ เป็นยังไง แล้ว 123 * 45 เท่ากับเท่าไร\",\n    ),\n  ],\n});\n\n// ดูว่า agent เรียก tool อะไรบ้าง\nfor (const message of result.messages) {\n  if (AIMessage.isInstance(message) && message.tool_calls?.length) {\n    console.log(\n      \"tool calls:\",\n      message.tool_calls.map((call) => ({\n        name: call.name,\n        args: call.args,\n      })),\n    );\n  }\n\n  console.log(`[${message.type}]`, message.text);\n}\n\nconsole.log(\"\\nfinal:\", result.messages.at(-1)?.text);\n";
// src/tools/weather.langchain.ts on the solutions branch, as it is.
const WEATHER = "import { tool } from \"@langchain/core/tools\";\nimport { getWeather } from \"../services/weather.service.js\";\nimport { weatherArgsSchema } from \"./weather.tool.js\";\n\n/**\n * LangChain adapter ของ tool get_weather\n *\n * ห่อ implementation เดิม (getWeather) + zod schema เดิม\n * ให้กลายเป็น tool ที่ createAgent ใช้ได้\n */\nexport const weatherTool = tool(getWeather, {\n  name: \"get_weather\",\n  description: \"ดึงข้อมูลสภาพอากาศปัจจุบันของเมืองที่ระบุ\",\n  schema: weatherArgsSchema,\n});\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  trace: ts(LESSON),
  weatherLangchain: ts(WEATHER),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (the model from .env, temperature 0). toolCalls / trace are lesson 18's own output;
// dupe / rawTool / readTrace come from src/probe/p16/*.ts. Long lines are cut and marked with "…".
export const outputs: Record<string, Block> = {
  toolCalls: text("tool calls: [\n  { name: 'get_weather', args: { location: 'กรุงเทพฯ', unit: 'celsius' } },\n  { name: 'calculate', args: { a: 123, b: 45, operator: '*' } }\n]"),
  trace: text("[human] วันนี้อากาศที่กรุงเทพฯ เป็นยังไง แล้ว 123 * 45 เท่ากับเท่าไร\n[ai] \n[tool] {\"location\":\"กรุงเทพฯ\",\"temperature\":33,…}\n[tool] {\"expression\":\"123 * 45\",\"result\":5535}\n[ai] - อากาศกรุงเทพฯ วันนี้: 33°C มีเมฆบางส่วน …"),
  dupe: text("[human] อากาศที่กรุงเทพฯ วันนี้กี่องศา\n[ai] \n[tool] {\"location\":\"กรุงเทพฯ\",\"temperature\":33}\n[ai] วันนี้ที่กรุงเทพฯ อุณหภูมิ **33 องศาเซลเซียส** ครับ"),
  rawTool: text("[human] อากาศที่กรุงเทพฯ วันนี้เป็นยังไง\n[ai] \n[tool] Error: get_weather is not a valid tool, try one of [calculate].\n[ai] ขออภัยครับ ตอนนี้ผมไม่สามารถดึงข้อมูลสภาพอากาศได้ …"),
  readTrace: text("จำนวน message: 5\ntype ทั้งหมด: human → ai → tool → tool → ai\ntool_calls ของใบสุดท้าย: []"),
};
