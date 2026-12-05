import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 9,
  "slug": "model-params",
  "title": "temperature กับ maxTokens: สองปุ่มที่คุมคำตอบ",
  "language": "th",
  "slideCount": 38
};

export const topics: Topics = {
  topics: [
    { id: 'temp', section: 'temperature: ปุ่มที่คุมการเดาคำ', title: 'temperature: ปุ่มที่คุมการเดาคำ', components: ['ช่วง 0–2', 'ความคมของกองคำ', 'ตั้งตอนสร้างโมเดล'] },
    { id: 'max', section: 'maxTokens: เพดานที่นับเป็น token', title: 'maxTokens: เพดานที่นับเป็น token', components: ['token', 'output เท่านั้น', 'ชื่อฟิลด์'] },
    { id: 'reason', section: 'เมื่อเพดานไม่พอ: reasoning tokens', title: 'เมื่อเพดานไม่พอ: reasoning tokens', components: ['reasoning tokens', 'finish_reason', 'เพดานเดียวรวมสองอย่าง'] },
  ],
};

// Code the slides show: the solutions files as they are, read by
// scratchpad script from the checkout (never retyped).
const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson09: ts("import { createLlm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 09: temperature — ควบคุมความแน่นอน vs ความสร้างสรรค์\n *\n *   temperature 0    → อยากได้ผลซ้ำเดิมที่สุด เหมาะกับงานที่ต้องแม่นยำ\n *   temperature สูง   → หลากหลาย/สร้างสรรค์ขึ้น แต่ควบคุมยากขึ้น\n *\n * ข้อควรรู้: temperature 0 ไม่ได้แปลว่าผลเหมือนเดิม 100%\n * เพราะผู้ให้บริการอาจมี floating point/batching ที่ทำให้ต่างเล็กน้อย\n *\n * โมเดล reasoning บางตัว (เช่น OpenAI o-series / gpt-5) รับแค่ค่า default\n * ถ้า LLM_MODEL เป็นโมเดลกลุ่มนี้ request ที่ตั้ง temperature อื่นจะได้ error 400\n */\n\nconst prompt = \"ตั้งชื่อร้านกาแฟในเชียงใหม่ 3 ชื่อ สั้น ๆ ไม่ต้องอธิบาย\";\n\n// ลองคำถามเดียวกันที่อุณหภูมิต่างกัน แล้วเทียบผล\nfor (const temperature of [0, 1.5]) {\n  const model = createLlm({ temperature });\n  const response = await model.invoke(prompt);\n\n  console.log(`\\n--- temperature ${temperature} ---`);\n  console.log(response.content);\n}\n\n// ลองรันซ้ำหลายครั้งจะเห็นชัดขึ้น:\n// - temperature 0    → ชื่อมักซ้ำเดิมหรือใกล้เคียง\n// - temperature 1.5  → ชื่อหลากหลายขึ้น"),
  lesson10: ts("import { createLlm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 10: จำกัดความยาวคำตอบด้วย maxTokens\n *\n * maxTokens = จำนวน token สูงสุดของ output (ไม่นับ input)\n *\n * จุดสำคัญ: โมเดลแบบ reasoning นับ reasoning tokens รวมใน budget นี้ด้วย\n * ถ้าตั้งน้อยเกินไป โมเดลอาจใช้ token หมดไปกับการ \"คิด\"\n * แล้วได้ content ว่าง ๆ กลับมา (finish_reason = \"length\")\n */\n\nconst prompt = \"เขียนเรื่องสั้นเกี่ยวกับทะเล 1 ย่อหน้า\";\n\nfor (const maxTokens of [100, 2000]) {\n  const response = await createLlm({ maxTokens }).invoke(prompt);\n\n  console.log(`\\n--- maxTokens ${maxTokens} ---`);\n  console.log(\"content:\", response.text || \"(ว่าง)\");\n  console.log(\"finish_reason:\", response.response_metadata.finish_reason);\n  console.log(\"usage:\", response.usage_metadata);\n}\n\n// สังเกต:\n// - maxTokens 100  → reasoning กิน token ไปเกือบหมด → content ว่างหรือถูกตัดกลางคำ\n// - maxTokens 2000 → คิดเสร็จแล้วยังเหลือ token ให้ตอบ → finish_reason = \"stop\""),
  config: ts("import { ChatOpenAI } from \"@langchain/openai\";\nimport type { ChatOpenAIFields } from \"@langchain/openai\";\nimport { env } from \"./env.config.js\";\n\n/**\n * LangChain config กลาง\n *\n * ใช้ endpoint เดียวกับ lessons ที่ผ่านมา (OpenAI-compatible)\n * แต่เปลี่ยนจาก axios มาเป็น ChatOpenAI ที่ LangChain เตรียมไว้ให้\n */\n\n/** สร้าง ChatOpenAI ที่ต่อ endpoint ใน .env แล้ว — ส่งเฉพาะค่าที่อยากเปลี่ยน */\nexport function createLlm(overrides: ChatOpenAIFields = {}) {\n  return new ChatOpenAI({\n    model: env.LLM_MODEL,\n    apiKey: env.API_KEY,\n    configuration: { baseURL: env.BASE_URL },\n    temperature: 0,\n    ...overrides,\n  });\n}\n\nexport const llm = createLlm();"),
  probeE: ts("import { createLlm } from \"../../configs/langchain.config.js\";\n\n/**\n * Probe E: maxTokens 200 — พอ reasoning กินไปส่วนหนึ่ง ข้อความที่เห็นจะถูกตัดกลางคำ\n */\n\nconst prompt = \"เขียนเรื่องสั้นเกี่ยวกับทะเล 1 ย่อหน้า\";\n\nconst response = await createLlm({ maxTokens: 200 }).invoke(prompt);\nconsole.log(\"content:\", JSON.stringify(response.text));\nconsole.log(\"finish_reason:\", response.response_metadata.finish_reason);\nconsole.log(\"usage:\", response.usage_metadata);"),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (opencode-go/deepseek-v4.1-flash): lessons 09 and 10, and
// src/probe/p09 (A, C, D, E). Long outputs are cut and marked with "…".
export const outputs: Record<string, Block> = {
  lesson09: text("--- temperature 0 ---\n1. เชียงกลิ่น  2. ดอยคั่ว  3. เมืองอุ่น\n--- temperature 1.5 ---\n1. ดอยใจ  2. หมอกคำ  3. ล้านนาเบรว์"),
  lesson10empty: text("--- maxTokens 100 ---\ncontent: (ว่าง)\nfinish_reason: length\nusage: {\n  output_tokens: 100,\n  input_tokens: 42,\n  total_tokens: 142,\n  …\n  output_token_details: { reasoning: 100 }\n}"),
  lesson10: text("--- maxTokens 2000 ---\ncontent: เช้าวันนั้นท้องทะเล…ชายหาด…\nfinish_reason: stop\nusage: { … output_tokens: 294, reasoning: 106 }"),
  probeA: text("run 1: 1. ดอยดริป 2. หมอกคอฟฟี่ 3. ล้านนาเบรว์\nrun 2: 1. ดอยละไม 2. เมืองเหนือ 3. ริมดอย\nrun 3: 1. ดอยดริป 2. เมืองเหนือ 3. ฟ้าล้านนา\nrun 4: 1. ดอยละมุน 2. คำเมือง 3. ป่าเหนือ\nrun 5: ดอยใจ ฟ้าล้านนา เหนือกาแฟ\n\nได้ 5 แบบจาก 5 ครั้ง"),
  probeC: text("model.maxTokens = undefined\nfinish_reason: stop\noutput_tokens: 251\nความยาวข้อความ: 416 ตัวอักษร"),
  probeD: text("run 1: - ดอยดริป - เหนือชง - เมืองคอฟ\nrun 2: 1. ดอยคอฟฟี่ 2. เหนือฟ้า 3. เชียงกาแฟ"),
  probeE: text("content: \"เช้าวันนั้น…เมื่อคลื่น\"\nfinish_reason: length\nusage: { … output_tokens: 200, reasoning: 94 }"),
};
