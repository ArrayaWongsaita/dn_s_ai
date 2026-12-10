import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 3,
  "slug": "json-output",
  "title": "ให้ LLM ตอบเป็น JSON",
  "language": "th",
  "slideCount": 42
};

export const topics: Topics = {
  topics: [
    { id: 'schema', section: 'schema: แบบถาดของคำตอบ', title: 'schema: แบบถาดของคำตอบ', components: ['ชนิดช่อง', 'กฎเพิ่ม', 'z.infer', 'z.toJSONSchema'] },
    { id: 'jsonmode', section: 'JSON mode: ขอ JSON แล้วตรวจ', title: 'JSON mode: ขอ JSON แล้วตรวจ', components: ['response_format', 'JSON.parse', 'safeParse', 'prettifyError'] },
    { id: 'strict', section: 'json_schema strict: ส่งแม่พิมพ์ไปด้วย', title: 'json_schema strict: ส่งแม่พิมพ์ไปด้วย', components: ['json_schema', 'required + additionalProperties', 'parse'] },
  ],
};

// src/lessons/01-api-basics/03-axios-json-output.ts on the solutions branch, as it is.
const LESSON = "import z from \"zod\";\nimport { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 03: กำหนด output ของ LLM ให้เป็น JSON\n *\n * ต่อยอดจาก lesson 01:\n * 1. สั่งโมเดลด้วย response_format ให้ตอบเป็น JSON\n * 2. ตรวจสอบว่า JSON ที่ได้ \"มีรูปร่างตามที่เราต้องการ\" จริง ด้วย zod\n * 3. ทางเลือกที่แน่นกว่า: ส่ง json_schema ไปกับ request (strict mode)\n */\n\n// ---------- 1) กำหนด schema = \"สัญญา\" ของ output ----------\n// เราเป็นคนกำหนดว่า output ต้องมี field อะไร ชนิดไหน\nconst studentSchema = z.object({\n  name: z.string(),\n  age: z.number().int(),\n  grade: z.number().min(0).max(4), // GPA 0.00 - 4.00\n  subjects: z.array(z.string()),\n});\n\ntype Student = z.infer<typeof studentSchema>;\n\n// แปลง zod schema เป็น JSON Schema ไว้บอกโมเดล\n// ($schema เป็น metadata ของ JSON Schema เอง ไม่ต้องส่งให้โมเดล)\nconst studentJsonSchema = { ...z.toJSONSchema(studentSchema), $schema: undefined };\n\nconst systemPrompt = [\n  \"คุณเป็นผู้ช่วยที่ตอบเป็น JSON เท่านั้น\",\n  \"ห้ามใส่ markdown หรือข้อความอื่นนอก JSON\",\n  \"ตอบเป็น object เดียวตาม JSON Schema นี้:\",\n  JSON.stringify(studentJsonSchema),\n].join(\"\\n\");\n\n// ---------- 2) เรียก LLM แบบ JSON mode ----------\nasync function askJson(prompt: string): Promise<unknown> {\n  const response = await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages: [\n      { role: \"system\", content: systemPrompt },\n      { role: \"user\", content: prompt },\n    ],\n    temperature: 0, // ให้ผลคงที่ที่สุด เท่าที่โมเดลทำได้\n    response_format: { type: \"json_object\" },\n  });\n\n  const content: string = response.data.choices[0].message.content;\n\n  // JSON mode รับประกันแค่ว่า \"parse ได้\"\n  // ไม่ได้รับประกันว่ามี field ครบ หรือชนิดข้อมูลถูก\n  return JSON.parse(content);\n}\n\n// ---------- 3) parse แล้ว validate ด้วย zod ----------\nconst raw = await askJson(\"สร้างข้อมูลนักเรียนสมมติ 1 คน พร้อมเกรดและวิชาที่เรียน\");\nconst parsed = studentSchema.safeParse(raw);\n\nif (!parsed.success) {\n  console.log(\"โมเดลตอบผิด schema:\");\n  console.log(z.prettifyError(parsed.error));\n  process.exit(1);\n}\n\nconst student: Student = parsed.data;\nconsole.log(\"student\", student);\nconsole.log(`${student.name} อายุ ${student.age} ปี GPA ${student.grade}`);\n\n// ---------- 4) ทางเลือกที่แน่นกว่า: json_schema + strict ----------\n// แทนที่จะหวังว่าโมเดลจะทำตาม prompt เราแนบ schema ไปกับ request เลย\n// ข้อดี: โมเดลถูกบังคับให้ได้ shape นี้ (strict ต้องมี required ครบ + additionalProperties: false)\nconst strictResponse = await llmClient.post(\"/chat/completions\", {\n  model: env.LLM_MODEL,\n  messages: [\n    { role: \"user\", content: \"สร้างข้อมูลนักเรียนสมมติ 1 คน พร้อมเกรดและวิชาที่เรียน\" },\n  ],\n  response_format: {\n    type: \"json_schema\",\n    json_schema: {\n      name: \"student\",\n      strict: true,\n      schema: studentJsonSchema,\n    },\n  },\n});\n\n// อ่านค่าแบบไม่ต้อง safeParse แล้ว เพราะ strict mode รับประกัน shape ให้แล้ว\n// แต่ยังควร parse() ไว้เป็น safety net เผื่อผู้ให้บริการไม่ทำตาม strict จริง\nconst strictStudent = studentSchema.parse(\n  JSON.parse(strictResponse.data.choices[0].message.content),\n);\n\nconsole.log(\"strict student\", strictStudent);";
const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-03 (deepseek-v4.1-flash). fenced / wrongShape are probes written for this Part (not in the repo).
// Long outputs are cut and marked with "…"; schemaJson is z.toJSONSchema's real output with lines joined.
export const outputs: Record<string, Block> = {
  schemaJson: text("{\n  \"type\": \"object\",\n  \"properties\": {\n    \"name\": { \"type\": \"string\" },\n    …\n    \"grade\": { \"type\": \"number\", \"minimum\": 0, \"maximum\": 4 },\n    …\n  },\n  \"required\": [\"name\", \"age\", \"grade\", \"subjects\"],\n  \"additionalProperties\": false\n}"),
  student: text("student {\n  name: 'สมชาย ใจดี',\n  age: 16,\n  grade: 3.75,\n  subjects: [ 'คณิตศาสตร์', 'ภาษาอังกฤษ', 'วิทยาศาสตร์', 'สังคมศึกษา' ]\n}\nสมชาย ใจดี อายุ 16 ปี GPA 3.75"),
  fenced: text("```json\n{\n  \"studentId\": \"STD-2024-00123\",\n  …\n}\n```\nSyntaxError: Unexpected token '`', \"```json\n{\n\"... is not valid JSON"),
  wrongShape: text("✖ Invalid input: expected string, received undefined\n  → at name\n✖ Invalid input: expected number, received undefined\n  → at age\n✖ Invalid input: expected number, received undefined\n  → at grade\n✖ Invalid input: expected array, received undefined\n  → at subjects"),
  strict: text("strict student {\n  name: 'นายกิตติพงษ์ ใจดี',\n  age: 16,\n  grade: 1,\n  subjects: [\n    'คณิตศาสตร์',\n    'วิทยาศาสตร์',\n    …\n    'คอมพิวเตอร์'\n  ]\n}"),
};
