import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 4,
  "slug": "tool-calls",
  "title": "ให้โมเดลขอเรียก tool",
  "language": "th",
  "slideCount": 42
};

export const topics: Topics = {
  topics: [
    { id: 'tool', section: 'tool: บัตรที่บอกว่าโมเดลขออะไรได้', title: 'tool: บัตรที่บอกว่าโมเดลขออะไรได้', components: ['name', 'description', 'parameters'] },
    { id: 'calls', section: 'tool_calls: คำขอที่ได้กลับมา', title: 'tool_calls: คำขอที่ได้กลับมา', components: ['finish_reason', 'id', 'function.name', 'function.arguments'] },
    { id: 'args', section: 'arguments: ค่าที่โมเดลกรอก', title: 'arguments: ค่าที่โมเดลกรอก', components: ['JSON.parse', 'weatherArgsSchema', 'tool_call_id'] },
    { id: 'choice', section: 'tool_choice: ใครเลือกว่าจะเรียก', title: 'tool_choice: ใครเลือกว่าจะเรียก', components: ['auto', 'none', 'required', 'ระบุชื่อ tool'] },
  ],
};

// src/lessons/01-api-basics/04-tool-calls.ts on the solutions branch, as it is.
const LESSON = "import { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\nimport { weatherArgsSchema, weatherTool } from \"../../tools/weather.tool.js\";\n\n/**\n * Lesson 04: Tools (function calling) — ดูว่าโมเดล \"ขอเรียก tool\" อย่างไร\n *\n * ไอเดียสำคัญ:\n * - เราไม่ได้ส่งโค้ดของฟังก์ชันให้โมเดล\n * - เราให้แค่ \"ชื่อ + คำอธิบาย + JSON Schema ของ arguments\"\n * - โมเดลตอบกลับมาเป็น tool_calls = ความตั้งใจว่าจะเรียกฟังก์ชันอะไร ด้วย argument อะไร\n * - lesson นี้ยังไม่รันฟังก์ชันจริง (lesson 05 ค่อยรัน แล้วส่งผลกลับด้วย role \"tool\")\n */\n\n// ---------- 1) tool ถูกแยกไว้ที่ src/tools/weather.tool.ts ----------\n// ข้างในมี zod schema ของ arguments + object ที่ส่งให้โมเดล\n// (โมเดลเห็นแค่ชื่อ + description + schema ไม่เห็น implementation)\n\n// ---------- 2) ส่ง tools ไปกับ request ----------\nconst response = await llmClient.post(\"/chat/completions\", {\n  model: env.LLM_MODEL,\n  messages: [\n    { role: \"system\", content: \"คุณเป็นผู้ช่วยที่ตอบสั้น ๆ และใช้ tool เมื่อจำเป็น\" },\n    { role: \"user\", content: \"วันนี้อากาศที่กรุงเทพฯ เป็นยังไง\" },\n  ],\n  tools: [weatherTool],\n  tool_choice: \"auto\", // ให้โมเดลตัดสินใจเองว่าจะเรียก tool หรือตอบเอง\n  temperature: 0,\n});\n\nconst choice = response.data.choices[0];\nconst message = choice.message;\n\nconsole.log(\"finish_reason:\", choice.finish_reason);\n// content จะเป็น null (หรือ \"\") เพราะโมเดลเลือกจะเรียก tool แทนการตอบ\nconsole.dir(\n  { role: message.role, content: message.content, tool_calls: message.tool_calls },\n  { depth: null },\n);\n\n// ---------- 3) อ่าน tool_calls ที่โมเดลตอบมา ----------\n// หมายเหตุ: arguments มาเป็น \"string\" ของ JSON ไม่ใช่ object\nconst toolCall = message.tool_calls?.[0];\n\nif (!toolCall) {\n  console.log(\"โมเดลตอบเองโดยไม่ใช้ tool:\", message.content);\n} else {\n  console.log(\"tool ที่โมเดลอยากเรียก:\", toolCall.function.name);\n  console.log(\"tool_call_id:\", toolCall.id);\n  console.log(\"arguments (raw string):\", toolCall.function.arguments);\n\n  const args = weatherArgsSchema.parse(JSON.parse(toolCall.function.arguments));\n  console.log(\"arguments (หลัง parse):\", args);\n\n  // 04 จบตรงนี้ — เรายังไม่ได้เรียก get_weather จริง\n  // 05 จะเอา toolCall นี้ไปสั่งงาน แล้วส่งผลกลับด้วย role \"tool\" + tool_call_id\n}\n\n// ---------- 4) tool_choice: \"auto\" = โมเดลเลือกเอง ----------\n// คำถามที่ไม่เกี่ยวกับ weather โมเดลจะตอบเองโดยไม่เรียก tool\nconst plain = await llmClient.post(\"/chat/completions\", {\n  model: env.LLM_MODEL,\n  messages: [{ role: \"user\", content: \"2 + 2 เท่ากับเท่าไร\" }],\n  tools: [weatherTool],\n  tool_choice: \"auto\",\n  temperature: 0,\n});\n\nconsole.log(\"ไม่ใช้ tool:\", plain.data.choices[0].message.content);";
// src/tools/weather.tool.ts on the solutions branch, as it is.
const TOOL = "import z from \"zod\";\n\n/**\n * Tool: get_weather\n *\n * แยกไว้ที่ src/tools/ เพื่อให้ lesson โฟกัสที่ขั้นตอนการเรียก API\n * ส่วน \"หน้าตา tool\" ที่โมเดลเห็น (ชื่อ + description + schema) รวมไว้ที่นี่ที่เดียว\n */\n\nexport const weatherArgsSchema = z.object({\n  location: z.string().describe(\"ชื่อเมืองหรือจังหวัด เช่น กรุงเทพฯ เชียงใหม่\"),\n  unit: z.enum([\"celsius\", \"fahrenheit\"]).optional().describe(\"หน่วยอุณหภูมิ\"),\n});\n\nexport type WeatherArgs = z.infer<typeof weatherArgsSchema>;\n\nexport const weatherTool = {\n  type: \"function\",\n  function: {\n    name: \"get_weather\",\n    description: \"ดึงข้อมูลสภาพอากาศปัจจุบันของเมืองที่ระบุ\",\n    parameters: { ...z.toJSONSchema(weatherArgsSchema), $schema: undefined },\n  },\n};";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON), tool: ts(TOOL) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-03 (deepseek-v4.1-flash). Probes A/B/C/E/F are in src/probe/p04/.
// Long outputs are cut and marked with "…"; parameters joins lines (values unchanged).
export const outputs: Record<string, Block> = {
  callResult: text("finish_reason: tool_calls\n{\n  role: 'assistant',\n  content: null,\n  tool_calls: [\n    {\n      index: 0,\n      type: 'function',\n      id: 'call_d9fd7a3d37474f7690285d02',\n      function: {\n        name: 'get_weather',\n        arguments: '{\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}'\n…"),
  callArgs: text("…\ntool ที่โมเดลอยากเรียก: get_weather\ntool_call_id: call_d9fd7a3d37474f7690285d02\narguments (raw string): {\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}\narguments (หลัง parse): { location: 'กรุงเทพฯ', unit: 'celsius' }"),
  plain: text("ไม่ใช้ tool: 2 + 2 = **4** ครับ 😊"),
  parameters: text("{\n  \"type\": \"object\",\n  \"properties\": {\n    \"location\": { \"type\": \"string\", \"description\": \"ชื่อเมืองหรือจังหวัด เช่น กรุงเทพฯ เชียงใหม่\" },\n    \"unit\": { \"type\": \"string\", \"enum\": [\"celsius\", \"fahrenheit\"] },\n    …\n  },\n  \"required\": [\"location\"],\n  \"additionalProperties\": false\n}"),
  probeContentNull: text("finish_reason: tool_calls\ncontent: null\ncontent === null: true\ntool_calls: true length: 1\nใช้ content ต่อ → TypeError: Cannot read properties of null (reading 'trim')"),
  probeNoTools: text("finish_reason: stop\ntool_calls: undefined\ncontent: ฉันไม่มีข้อมูลสภาพอากาศแบบเรียลไทม์ จึงบอกอากาศวันนี้ที่กรุงเทพฯ ตอนนี้ไม่ได้ครับ …"),
  probeArgs: text("typeof arguments: string\narguments: {\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}\nargs.location (ไม่ parse): undefined\nJSON.parse แล้ว args.location: กรุงเทพฯ"),
  probeToolCalls: text("tool_calls: undefined\nTypeError: Cannot read properties of undefined (reading '0')"),
  probeChoice: text("--- required + 2+2 ---\nfinish_reason: tool_calls\ncontent: \ntool_calls: [ { name: 'get_weather',\n  arguments: '{\"location\": \"กรุงเทพฯ\", …}' } ]\n…\n--- none + weather ---\nfinish_reason: stop\ncontent: ขออภัยครับ/ค่ะ ฉันไม่สามารถตรวจสอบสภาพอากาศแบบเรียลไทม์ของกรุงเทพฯ วันนี้ได้โดยตรง …\ntool_calls: undefined"),
};
