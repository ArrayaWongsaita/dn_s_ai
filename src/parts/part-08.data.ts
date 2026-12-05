import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 8,
  "slug": "langchain-invoke",
  "title": "เรียกโมเดลด้วย LangChain",
  "language": "th",
  "slideCount": 41
};

export const topics: Topics = {
  topics: [
    { id: 'chatopenai', section: 'ChatOpenAI: โมเดลที่ตั้งค่าไว้', title: 'ChatOpenAI: โมเดลที่ตั้งค่าไว้', components: ['model', 'apiKey', 'baseURL', 'temperature'] },
    { id: 'invoke', section: 'messages + invoke: ส่งใบสั่งแล้วรอ', title: 'messages + invoke: ส่งใบสั่งแล้วรอ', components: ['HumanMessage', 'messages[]', 'invoke', 'await'] },
    { id: 'aimessage', section: 'AIMessage: อ่านจานที่ได้', title: 'AIMessage: อ่านจานที่ได้', components: ['content', 'usage_metadata', 'tool_calls'] },
  ],
};

// src/lessons/02-langchain-basics/08-langchain-invoke.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 08: LangChain — เรียกโมเดลครั้งแรกด้วย invoke()\n *\n * เทียบกับ lesson 01:\n *   axios.post(\"/chat/completions\", { messages: [...] })\n *   → llm.invoke([...messages])\n *\n * LangChain จัดการ request/response ให้ เหลือแค่ฝั่งเรา:\n * - ส่ง message\n * - อ่าน content กับ usage กลับมา\n */\n\nconst response = await llm.invoke([\n  new HumanMessage(\"สวัสดี แนะนำตัวสั้น ๆ 1 ประโยค\"),\n]);\n\nconsole.log(\"content:\", response.content);\nconsole.log(\"usage:\", response.usage_metadata);\n\n// สังเกตว่า response เป็น AIMessage ไม่ใช่ JSON ดิบ\n// - response.content        → ข้อความตอบ\n// - response.usage_metadata → input/output/total tokens\n// - response.tool_calls     → tool ที่โมเดลอยากเรียก (ยังไม่ใช้ใน lesson นี้)\n";
// src/configs/langchain.config.ts on the solutions branch, as it is.
const CONFIG = "import { ChatOpenAI } from \"@langchain/openai\";\nimport type { ChatOpenAIFields } from \"@langchain/openai\";\nimport { env } from \"./env.config.js\";\n\n/**\n * LangChain config กลาง\n *\n * ใช้ endpoint เดียวกับ lessons ที่ผ่านมา (OpenAI-compatible)\n * แต่เปลี่ยนจาก axios มาเป็น ChatOpenAI ที่ LangChain เตรียมไว้ให้\n */\n\n/** สร้าง ChatOpenAI ที่ต่อ endpoint ใน .env แล้ว — ส่งเฉพาะค่าที่อยากเปลี่ยน */\nexport function createLlm(overrides: ChatOpenAIFields = {}) {\n  return new ChatOpenAI({\n    model: env.LLM_MODEL,\n    apiKey: env.API_KEY,\n    configuration: { baseURL: env.BASE_URL },\n    temperature: 0,\n    ...overrides,\n  });\n}\n\nexport const llm = createLlm();\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  lessonCall: ts(LESSON),
  config: ts(CONFIG),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p08. Trimmed with "…".
export const outputs: Record<string, Block> = {
  lesson: text("content: สวัสดีครับ ผมเป็นผู้ช่วย AI ที่พร้อมตอบคำถามและช่วยเหลือคุณในงานต่าง ๆ ครับ\nusage: {\n  output_tokens: 150,\n  input_tokens: 46,\n  total_tokens: 196,\n  …\n}"),
  lessonCall: text("content: สวัสดีครับ ผมเป็นผู้ช่วย AI ที่พร้อมตอบคำถามและช่วยเหลือคุณในงานต่าง ๆ ครับ"),
  lessonContent: text("content: สวัสดีครับ ผมเป็นผู้ช่วย AI ที่พร้อมตอบคำถามและช่วยเหลือคุณในงานต่าง ๆ ครับ"),
  a: text("constructor: AIMessage\ncontent: สวัสดี\ntool_calls: []\ntypeof response.data: undefined\nTypeError: Cannot read properties of undefined (reading 'choices')"),
  b: text("TypeError: promptValue.toChatMessages is not a function"),
  c: text("usage_metadata: {\n  output_tokens: 50,\n  input_tokens: 40,\n  total_tokens: 90,\n  …\n}\nprompt_tokens: undefined\ncompletion_tokens: undefined\ninput_tokens: 40\noutput_tokens: 50"),
  d: text("response: Promise { <pending> }\ntypeof response.content: undefined\ncontent: undefined"),
};
