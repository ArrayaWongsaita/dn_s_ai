import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 2,
  "slug": "chat-roles",
  "title": "role ใน messages: ใครพูดอะไร",
  "language": "th",
  "slideCount": 39
};

export const topics: Topics = {
  topics: [
    { id: 'client', section: 'llmClient: พนักงานประจำ', title: 'llmClient: พนักงานประจำ', components: ['baseURL', 'request interceptor', 'response interceptor', 'chat()'] },
    { id: 'system', section: 'system: โน้ตถึงเชฟ', title: 'system: โน้ตถึงเชฟ', components: [] },
    { id: 'fewshot', section: 'assistant: ตัวอย่างคำตอบ', title: 'assistant: ตัวอย่างคำตอบ', components: ['คู่ตัวอย่าง', 'คำถามจริง'] },
    { id: 'history', section: 'history: จดบทสนทนาไว้ส่งทุกครั้ง', title: 'history: จดบทสนทนาไว้ส่งทุกครั้ง', components: ['array', 'push assistant', 'push user', 'ส่งทั้งก้อน'] },
  ],
};

// src/lessons/01-api-basics/02-chat-roles.ts and src/configs/axios.config.ts on the solutions branch, as they are.
const ROLES = "import { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 02: role ของ message ใน Chat Completions API\n *\n * สิ่งที่ API นี้รับจริง ๆ คือ \"บทสนทนา\" (array ของ message)\n * แต่ละ message มี role บอกว่า \"ใครพูด\" ซึ่งมีผลกับคำตอบมาก\n *\n *  role      | ใครพูด                 | ใช้ทำอะไร\n *  ----------|------------------------|---------------------------------------------\n *  system    | ผู้ควบคุม               | กำหนดกฎ บุคลิก รูปแบบคำตอบ (มีผลทั้งบทสนทนา)\n *  user      | ผู้ใช้                  | คำถาม/คำสั่ง\n *  assistant | โมเดล                   | คำตอบของโมเดล + ใช้เป็น few-shot example/ประวัติสนทนา\n *  tool      | ผลลัพธ์จากเครื่องมือ      | ส่งผล function calling กลับให้โมเดล (lesson ถัด ๆ ไป)\n */\n\ntype Role = \"system\" | \"user\" | \"assistant\" | \"tool\";\n\ntype Message = {\n  role: Role;\n  content: string;\n};\n\nasync function chat(messages: Message[]): Promise<string> {\n  const response = await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages,\n    temperature: 0,\n  });\n\n  return response.data.choices[0].message.content;\n}\n\n// ---------- 1) system = กำหนดบุคลิก/กฎของผู้ช่วย ----------\n// คำถามเดียวกัน แต่ system ต่างกัน ได้คำตอบคนละแบบ\nconst question = \"วันนี้มีอะไรน่าสนใจ\";\n\nconst asPirate = await chat([\n  { role: \"system\", content: \"คุณเป็นโจรสลัด ตอบสั้น ๆ ด้วยน้ำเสียงโจรสลัด\" },\n  { role: \"user\", content: question },\n]);\n\nconst asTeacher = await chat([\n  { role: \"system\", content: \"คุณเป็นครูประถม ตอบสั้น ๆ ด้วยภาษาง่าย ๆ ที่เด็กเข้าใจ\" },\n  { role: \"user\", content: question },\n]);\n\nconsole.log(\" pirate:\", asPirate);\nconsole.log(\"teacher:\", asTeacher);\n\n// ---------- 2) assistant = คำตอบของโมเดล / ใช้เป็น few-shot ----------\n// ใส่ assistant ก่อนหน้า = บอกโมเดลว่า \"คำตอบที่ดีควรหน้าตาแบบนี้\"\n// เทคนิคนี้เรียกว่า few-shot prompting\nconst fewShot = await chat([\n  {\n    role: \"system\",\n    content: 'แปลงประโยคเป็น JSON {\"sentiment\": \"positive\" | \"negative\", \"text\": \"...\"} เท่านั้น',\n  },\n  { role: \"user\", content: \"ฉันชอบข้าวผัดมาก\" },\n  { role: \"assistant\", content: '{\"sentiment\":\"positive\",\"text\":\"ฉันชอบข้าวผัดมาก\"}' },\n  { role: \"user\", content: \"วันนี้ฝนตกน่าเบื่อ\" },\n]);\n\nconsole.log(\"few-shot:\", fewShot);\n\n// ---------- 3) เก็บประวัติ = โมเดลจำบริบทได้ ----------\n// โมเดลไม่มีความจำระหว่าง request\n// ทุกครั้งที่เรียก ต้องส่งประวัติบทสนทนาทั้งหมดไปด้วย\nconst messages: Message[] = [\n  { role: \"system\", content: \"ตอบสั้น ๆ\" },\n  { role: \"user\", content: \"ฉันชื่อนนท์\" },\n];\n\nconst firstReply = await chat(messages);\nconsole.log(\"assistant:\", firstReply);\n\n// เก็บคำตอบของโมเดลกลับเข้า history แล้วถามต่อ\nmessages.push({ role: \"assistant\", content: firstReply });\nmessages.push({ role: \"user\", content: \"ฉันชื่ออะไร\" });\n\nconst secondReply = await chat(messages);\nconsole.log(\"assistant:\", secondReply);";
const CONFIG = "import axios from \"axios\";\nimport type { AxiosError } from \"axios\";\nimport { env } from \"./env.config.js\";\n\n/**\n * axios instance กลางสำหรับเรียก LLM API\n *\n * ข้อดีเทียบกับการเรียก axios.post ตรง ๆ ทุกครั้ง:\n * - ตั้ง baseURL / timeout / header ครั้งเดียว\n * - เปลี่ยน API key หรือ URL ทีเดียว มีผลทุกที่\n * - จัดการ error รูปแบบเดียวกันทั้งโปรเจกต์\n */\nexport const llmClient = axios.create({\n  baseURL: env.BASE_URL,\n  timeout: 120_000, // โมเดล reasoning อาจใช้เวลานาน\n});\n\n// ---------- request interceptor ----------\n// แนบ API key ทุก request ที่ยิงผ่าน instance นี้\n// (อ่านจาก env ตอนยิงจริง จึงเปลี่ยน key ระหว่างรันได้)\nllmClient.interceptors.request.use((config) => {\n  config.headers.Authorization = `Bearer ${env.API_KEY}`;\n  return config;\n});\n\n// ---------- response interceptor ----------\n// แปลง error ให้อ่านง่าย แล้ว reject ต่อ (ไม่กลืน error)\nllmClient.interceptors.response.use(\n  (response) => response,\n  (error: AxiosError<{ error?: { message?: string } }>) => {\n    // ผู้ใช้กดยกเลิก (AbortController) ไม่ใช่ error จริง\n    if (axios.isCancel(error)) {\n      return Promise.reject(error);\n    }\n\n    const status = error.response?.status;\n    const apiMessage = error.response?.data?.error?.message;\n\n    if (status) {\n      console.error(`[llmClient] ${status}: ${apiMessage ?? error.message}`);\n    } else if (error.code === \"ECONNABORTED\") {\n      console.error(`[llmClient] timeout หลัง ${error.config?.timeout} ms`);\n    } else {\n      console.error(`[llmClient] ${error.message}`);\n    }\n\n    return Promise.reject(error);\n  },\n);";
// A probe written for this Part: llmClient with a wrong key (run with API_KEY=wrong-key).
const BADKEY = "import { llmClient } from \"../configs/axios.config.js\";\nimport { env } from \"../configs/env.config.js\";\n\ntry {\n  await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages: [{ role: \"user\", content: \"hi\" }],\n  });\n} catch (e: any) {\n  console.log(\"caught:\", e.message);\n}";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  config: ts(CONFIG),
  roles: ts(ROLES),
  pirate: ts(ROLES),
  fewShot: ts(ROLES),
  badKey: ts(BADKEY),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-03 (LLM_MODEL=opencode-go/deepseek-v4.1-flash). Long answers are cut and marked with "…".
export const outputs: Record<string, Block> = {
  badKey: text(`[llmClient] 401: virtual key is required. Provide a virtual key via the x-bf-vk header.
caught: Request failed with status code 401`),
  pirate: text(` pirate: อาร์ร์! วันนี้ลมตะวันออกพัดแรง เหมาะออกเรือล่าขุมทรัพย์! …`),
  pirateTeacher: text(` pirate: อาร์ร์! วันนี้ลมตะวันออกพัดแรง เหมาะออกเรือล่าขุมทรัพย์! มีข่าวเกาะร้างกลางทะเลโผล่ขึ้นมา …
teacher: วันนี้มีเรื่องน่าสนใจหลายอย่างนะ 😊
เช่น ลองมองท้องฟ้าดูเมฆเป็นรูปอะไรก็ได้ เรียนรู้คำใหม่ 1 คำ หรือช่วยเพื่อนทำดี 1 อย่าง
หนูอยากให้ครูเล่าเรื่องอะไรน่าสนใจคะ?`),
  noSystem: text(`no system: วันนี้ (2 ต.ค. 2025) มีเรื่องน่าสนใจในปฏิทินสากล เช่น

- **วันอหิงสาสากล (International Day of Non-Violence)** ตรงกับวันเกิดของมหาตมะ คานธี
- **วันสัตว์ฟาร์มโลก (World Farm Animals Day)** เพื่อรณรงค์เรื่องสวัสดิภาพสัตว์ฟาร์ม
…`),
  fewShot: text(`few-shot: {"sentiment":"negative","text":"วันนี้ฝนตกน่าเบื่อ"}`),
  zeroShot: text(`few-shot: {"sentiment":"negative","text":"วันนี้ฝนตกน่าเบื่อ"}
zero-shot: {"sentiment":"negative","text":"วันนี้ฝนตกน่าเบื่อ"}`),
  history: text(`assistant: ยินดีที่ได้รู้จักนนท์นะ 😊
assistant: คุณชื่อ **นนท์** ครับ 😊`),
  noHistory: text(`assistant: ยินดีที่ได้รู้จักนนท์นะ
assistant: ฉันไม่รู้ค่ะ คุณยังไม่ได้บอกชื่อของคุณเลย 🙂`),
};
