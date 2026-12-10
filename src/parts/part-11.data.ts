import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  course: 'llm-api',
  part: 11,
  slug: 'langchain-structured-output',
  title: 'ได้ object ตาม schema ในบรรทัดเดียว',
  language: 'th',
  slideCount: 29,
};

export const topics: Topics = {
  topics: [
    { id: 'structured', section: 'withStructuredOutput: บรรทัดเดียวได้ object', title: 'withStructuredOutput: บรรทัดเดียวได้ object', components: ['schema + .describe', 'withStructuredOutput', 'invoke', 'object'] },
    { id: 'methods', section: 'ข้างในกล่อง: สามวิธีส่ง schema', title: 'ข้างในกล่อง: สามวิธีส่ง schema', components: ['json_schema', 'functionCalling', 'jsonMode'] },
    { id: 'raw', section: 'includeRaw: อยากได้ทั้ง object และ AIMessage', title: 'includeRaw: อยากได้ทั้ง object และ AIMessage', components: ['includeRaw', '{ raw, parsed }'] },
  ],
};

// src/lessons/02-langchain-basics/13-langchain-structured-output.ts on the solutions branch, as it is.
const LESSON = "import z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 13: Structured output\n *\n * เทียบกับ lesson 03:\n * - 03 เขียน JSON mode + JSON.parse + safeParse เอง\n * - 13 ใช้ withStructuredOutput() ให้ LangChain จัดการทั้งหมด\n *\n * ผลลัพธ์ที่ได้เป็น object ตาม zod schema พร้อม type ที่ถูกต้อง\n */\n\nconst studentSchema = z.object({\n  name: z.string().describe(\"ชื่อนักเรียน\"),\n  age: z.number().int().describe(\"อายุ\"),\n  grade: z.number().min(0).max(4).describe(\"เกรดเฉลี่ย 0-4\"),\n  subjects: z.array(z.string()).describe(\"วิชาที่เรียน\"),\n});\n\nconst structuredLlm = llm.withStructuredOutput(studentSchema);\n\nconst student = await structuredLlm.invoke(\n  \"สร้างข้อมูลนักเรียนสมมติ 1 คน พร้อมเกรดและรายชื่อวิชา\",\n);\n\nconsole.log(student);\nconsole.log(`${student.name} อายุ ${student.age} ปี GPA ${student.grade}`);\n";
// โค้ดทดลองของ Part นี้ (src/probe/p11/c-function-calling.ts, ไม่อยู่ใน repo), as it is.
const PROBE_C = "import z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Probe C: บังคับ method: \"functionCalling\"\n * ถามว่าใบเบิก (tool_calls) โผล่มาจริงไหม เมื่อเลือกวิธีนี้\n */\n\nconst studentSchema = z.object({\n  name: z.string().describe(\"ชื่อนักเรียน\"),\n  age: z.number().int().describe(\"อายุ\"),\n  grade: z.number().min(0).max(4).describe(\"เกรดเฉลี่ย 0-4\"),\n  subjects: z.array(z.string()).describe(\"วิชาที่เรียน\"),\n});\n\nconst structuredLlm = llm.withStructuredOutput(studentSchema, {\n  method: \"functionCalling\",\n  includeRaw: true,\n});\n\nconst result = await structuredLlm.invoke(\n  \"สร้างข้อมูลนักเรียนสมมติ 1 คน พร้อมเกรดและรายชื่อวิชา\",\n);\n\nconsole.log(\"parsed:\", result.parsed);\nconsole.log(\"tool_calls:\", JSON.stringify(result.raw.tool_calls, null, 2));\nconsole.log(\"content:\", JSON.stringify(result.raw.content));\nconsole.log(\"finish_reason:\", result.raw.response_metadata.finish_reason);\n";
// โค้ดทดลองของ Part นี้ (src/probe/p11/b-raw.ts, ไม่อยู่ใน repo), as it is.
const PROBE_B = "import z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n// Probe B: includeRaw — ได้ทั้ง AIMessage เดิม (raw) และ object (parsed)\nconst studentSchema = z.object({\n  name: z.string().describe(\"ชื่อนักเรียน\"),\n  age: z.number().int().describe(\"อายุ\"),\n  grade: z.number().min(0).max(4).describe(\"เกรดเฉลี่ย 0-4\"),\n  subjects: z.array(z.string()).describe(\"วิชาที่เรียน\"),\n});\n\nconst structuredLlm = llm.withStructuredOutput(studentSchema, {\n  includeRaw: true,\n});\n\nconst result = await structuredLlm.invoke(\n  \"สร้างข้อมูลนักเรียนสมมติ 1 คน พร้อมเกรดและรายชื่อวิชา\",\n);\n\nconsole.log(\"keys:\", Object.keys(result));\nconsole.log(\"parsed.name:\", result.parsed?.name);\nconsole.log(\"finish_reason:\", result.raw.response_metadata.finish_reason);\nconsole.log(\"total_tokens:\", result.raw.usage_metadata?.total_tokens);\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  method: ts(PROBE_C),
  raw: ts(PROBE_B),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-03 (deepseek-v4.1-flash), ของ lesson 13 และของ 5 probes ใน src/probe/p11 (ไม่อยู่ใน repo).
// Long outputs are cut with "…"; the slide says so in a notice.
export const outputs: Record<string, Block> = {
  lesson: text("{\n  name: 'นายณภัทร ใจดี',\n  age: 16,\n  grade: 4,\n  subjects: [\n    'คณิตศาสตร์',\n    'วิทยาศาสตร์',\n    'ภาษาอังกฤษ',\n    …\n  ]\n}\nนายณภัทร ใจดี อายุ 16 ปี GPA 4"),
  readContent: text("typeof student: object\nstudent.content: undefined\nstudent.text: undefined\nstudent.name: นายกิตติภูมิ ใจดี"),
  wire: text("response_format: {\n  \"type\": \"json_schema\",\n  \"json_schema\": {\n    \"name\": \"extract\", \"strict\": true,\n    \"schema\": { … \"description\": \"ชื่อนักเรียน\" …,\n      \"required\": [\"name\", \"age\", \"grade\", \"subjects\"] }\n  }\n}\ntools: undefined"),
  method: text("parsed: {\n  name: 'ธนกร วงศ์วิวัฒน์', age: 16, grade: 3.45, …\n}\ntool_calls: [\n  { \"name\": \"extract\",\n    \"args\": { \"name\": \"ธนกร วงศ์วิวัฒน์\", \"age\": 16, \"grade\": 3.45, … },\n    \"type\": \"tool_call\", \"id\": \"call-0b2ea917-…\" }\n]\nfinish_reason: tool_calls"),
  parseFail: text("ชื่อ error: Error\nข้อความ: Failed to parse. Text: \"{ … }\". Error: [\n  { \"path\": [\"name\"], \"message\": \"Invalid input: expected string, received undefined\" },\n  { \"path\": [\"age\"], \"message\": \"Invalid input: expected number, received undefined\" },\n  { \"path\": [\"grade\"], … },\n  { \"path\": [\"subjects\"], … }\n]\nTroubleshooting URL: …/errors/OUTPUT_PARSING_FAILURE/"),
  raw: text("keys: [ 'raw', 'parsed' ]\nparsed.name: ธนกฤต ใจดี\nfinish_reason: stop\ntotal_tokens: 1358"),
  nullParsed: text("parsed: null\ncontent: \"{ \\\"student_id\\\": \\\"67010001\\\", … \\\"gpa\\\": 3.50 }\""),
};
