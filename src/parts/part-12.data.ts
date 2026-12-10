import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 12,
  "slug": "langchain-tools",
  "title": "ให้โมเดลเรียก tool ด้วย LangChain",
  "language": "th",
  "slideCount": 29
};

export const topics: Topics = {
  topics: [
    { id: 'tool', section: 'tool(): ห่อฟังก์ชันเป็นบัตร', title: 'tool(): ห่อฟังก์ชันเป็นบัตร', components: ['ฟังก์ชันจริง', 'name', 'description', 'schema'] },
    { id: 'bindtools', section: 'bindTools(): ยื่นบัตรให้ครัว', title: 'bindTools(): ยื่นบัตรให้ครัว', components: ['tools array', 'llmWithTools', 'tool_calls'] },
    { id: 'invoke', section: 'tool.invoke(): วิ่งไปหยิบของ', title: 'tool.invoke(): วิ่งไปหยิบของ', components: ['toolCall', 'schema', 'calculate', 'ToolMessage'] },
  ],
};

// src/lessons/02-langchain-basics/14-langchain-tools.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport type { BaseMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 14: Tools ด้วย LangChain\n *\n * เทียบกับ lesson 04-05:\n * - 04-05 เขียน schema + tool loop เอง\n * - 14 ใช้ tool() + bindTools() + ToolMessage\n *\n * flow เดิม: user → AI ขอเรียก tool → เรารัน → ส่ง ToolMessage กลับ → AI ตอบ\n */\n\nconst llmWithTools = llm.bindTools([calculateTool]);\n\nconst messages: BaseMessage[] = [\n  new HumanMessage(\"123 * 45 เท่ากับเท่าไร\"),\n];\n\n// ---------- รอบที่ 1: โมเดลขอเรียก tool ----------\nconst first = await llmWithTools.invoke(messages);\nconsole.log(\"tool_calls:\", first.tool_calls);\n\nconst toolCall = first.tool_calls?.[0];\nif (!toolCall) {\n  throw new Error(\"โมเดลไม่ได้เรียก tool\");\n}\n\n// ---------- รัน tool จริง ----------\n// ส่ง ToolCall ทั้งก้อนได้ LangChain จะดึง args + ตรวจ schema ให้\n// และคืน ToolMessage ที่พร้อมส่งกลับให้โมเดลเลย\nconst toolMessage = await calculateTool.invoke(toolCall);\nconsole.log(\"tool message:\", toolMessage);\n\n// ---------- รอบที่ 2: ส่งผลกลับให้โมเดล ----------\nmessages.push(first);\nmessages.push(toolMessage);\n\nconst final = await llmWithTools.invoke(messages);\nconsole.log(\"final:\", final.text);\n";

// src/tools/calculator.langchain.ts on the solutions branch, as it is.
const CALC_LANG = "import { tool } from \"@langchain/core/tools\";\nimport { calculate } from \"../services/calculator.service.js\";\nimport { calculatorArgsSchema } from \"./calculator.tool.js\";\n\n/**\n * LangChain adapter ของ tool calculate\n *\n * ห่อ implementation เดิม (calculate) + zod schema เดิม\n * ให้กลายเป็น tool ที่ LangChain ใช้กับ bindTools() ได้\n */\nexport const calculateTool = tool(calculate, {\n  name: \"calculate\",\n  description: \"คำนวณเลขพื้นฐานระหว่างตัวเลข 2 จำนวน (บวก ลบ คูณ หาร)\",\n  schema: calculatorArgsSchema,\n});\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  lessonCalls: ts(LESSON),
  lessonMessage: ts(LESSON),
  lessonFinal: ts(LESSON),
  calcLang: ts(CALC_LANG),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p12. Trimmed with "…".
export const outputs: Record<string, Block> = {
  toolCalls: text("tool_calls: [\n  { name: 'calculate', args: { a: 123, b: 45, operator: '*' } },\n  …\n]"),
  toolMessage: text("tool message: ToolMessage {\n  \"content\": \"{\\\"expression\\\":\\\"123 * 45\\\",\\\"result\\\":5535}\",\n  \"name\": \"calculate\",\n  …\n  \"tool_call_id\": \"call_6c5be60ab71343cfb9774de5\"\n}"),
  final: text("final: 123 × 45 = **5,535** ครับ"),
  toolDirect: text("{ expression: '123 * 45', result: 5535 }"),
  a: text("content: \"\"\ntool_calls: [\n  { name: 'calculate', args: { a: 123, b: 45, operator: '*' } }\n]\nเอามาเป็นคำตอบสุดท้าย: \"\""),
  b: text("TypeError: Cannot read properties of undefined (reading 'name')\nของจริง name: calculate\nของจริง args: { a: 123, b: 45, operator: '*' }"),
  c: text("SyntaxError: \"[object Object]\" is not valid JSON"),
  d: text("Error: Unable to coerce message from array: only human, AI, system, …\nReceived: {\n  \"expression\": \"123 * 45\",\n  \"result\": 5535\n}"),
};

// An Example shows the output whose key is its snippet's name.
outputs.lessonCalls = outputs.toolCalls;
outputs.lessonMessage = outputs.toolMessage;
outputs.lessonFinal = outputs.final;
