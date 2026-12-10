import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 10,
  "slug": "messages-prompt-template",
  "title": "ข้อความสนทนาและแม่แบบคำสั่ง",
  "language": "th",
  "slideCount": 27
};

export const topics: Topics = {
  topics: [
    { id: 'messages', section: 'messages: 3 ชนิดกับ history', title: 'message 3 ชนิดกับ history', tagline: 'สามชนิดที่แทน role และ history ที่โตขึ้นทุกคำถาม', components: ['SystemMessage', 'HumanMessage', 'AIMessage', '.text'] },
    { id: 'template', section: 'ChatPromptTemplate: แม่แบบคำสั่ง', title: 'ChatPromptTemplate: แม่แบบคำสั่ง', tagline: 'เขียนรูปคำสั่งครั้งเดียว เติมช่องทุกครั้งที่เรียก', components: ['fromMessages', 'formatMessages', 'pipe + invoke'] },
  ],
};

// src/lessons/02-langchain-basics/11-langchain-messages.ts on the solutions branch, as it is.
const LESSON11 = "import { AIMessage, HumanMessage, SystemMessage } from \"@langchain/core/messages\";\nimport type { BaseMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 11: Messages & history\n *\n * เทียบกับ lesson 02 (role ใน axios):\n * - role \"system\"    → SystemMessage\n * - role \"user\"      → HumanMessage\n * - role \"assistant\" → AIMessage\n *\n * โมเดลไม่มีความจำระหว่าง request เหมือนเดิม\n * ต้องเก็บ history แล้วส่งไปทุกครั้ง\n */\n\nconst messages: BaseMessage[] = [\n  new SystemMessage(\"คุณเป็นครูสอนภาษาไทย ตอบสั้น ๆ\"),\n  new HumanMessage(\"ฉันชื่อนนท์\"),\n];\n\n// ---------- รอบที่ 1 ----------\nconst first = await llm.invoke(messages);\nconsole.log(\"AI:\", first.text);\n\n// ---------- เก็บคำตอบลง history แล้วถามต่อ ----------\nmessages.push(new AIMessage(first.text));\nmessages.push(new HumanMessage(\"ฉันชื่ออะไร\"));\n\nconst second = await llm.invoke(messages);\nconsole.log(\"AI:\", second.text);\n";

// src/lessons/02-langchain-basics/12-langchain-prompt-template.ts on the solutions branch, as it is.
const LESSON12 = "import { ChatPromptTemplate } from \"@langchain/core/prompts\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 12: แม่แบบคำสั่งด้วย ChatPromptTemplate.fromMessages\n *\n * เทียบกับ lesson 11:\n * - 11 สร้าง SystemMessage/HumanMessage ตรง ๆ\n * - 12 ใช้ template + ตัวแปร {placeholder} แล้วให้ LangChain สร้าง message ให้\n *\n * ข้อดี: เปลี่ยน role/topic ได้โดยไม่ต้องเขียน message ใหม่\n */\n\nconst prompt = ChatPromptTemplate.fromMessages([\n  [\"system\", \"คุณเป็น {role} ตอบสั้น ๆ\"],\n  [\"human\", \"อธิบาย {topic} ให้เข้าใจง่าย ๆ\"],\n]);\n\n// ---------- 1) ดูข้อความจริงที่ template สร้าง ----------\nconst messages = await prompt.formatMessages({\n  role: \"ครูประถม\",\n  topic: \"แรงโน้มถ่วง\",\n});\n\nconsole.dir(messages, { depth: null });\n\n// ---------- 2) ต่อ template เข้ากับโมเดลเป็น chain ----------\nconst chain = prompt.pipe(llm);\n\nconst response = await chain.invoke({\n  role: \"ครูประถม\",\n  topic: \"แรงโน้มถ่วง\",\n});\n\nconsole.log(\"\\nAI:\", response.text);\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson11First: ts(LESSON11),
  lesson11History: ts(LESSON11),
  lesson12Template: ts(LESSON12),
  lesson12Chain: ts(LESSON12),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs of the two lessons and src/probe/p10, 2026-12-04. Long output is trimmed with "…".
export const outputs: Record<string, Block> = {
  lesson11First: text("AI: สวัสดีครับนนท์ ยินดีที่ได้รู้จักนะครับ มีอะไรให้ครูช่วยเรื่องภาษาไทยไหมครับ"),
  lesson11History: text("AI: สวัสดีครับนนท์ ยินดีที่ได้รู้จักนะครับ มีอะไรให้ครูช่วยเรื่องภาษาไทยไหมครับ\nAI: คุณชื่อนนท์ครับ"),
  formatMessages: text("[\n  SystemMessage {\n    content: 'คุณเป็น ครูประถม ตอบสั้น ๆ',\n    type: 'system',\n    …\n  },\n  HumanMessage {\n    content: 'อธิบาย แรงโน้มถ่วง …',\n    type: 'human',\n    …\n  }\n]"),
  lesson12Chain: text("AI: แรงโน้มถ่วง คือ “แรงดึงดูด” ที่โลกดึงเรากับสิ่งของให้เข้าหาโลกครับ\nเช่น ปล่อยดินสอแล้วมันตกลงพื้น เพราะโลกดึงดินสอลงมา และมันยังทำให้เรายืนอยู่บนพื้นได้ ไม่ลอยไปไหนด้วยครับ"),
  probeB: text("AI 1: 5821\nAI 2: 7384"),
  probeC: text("error: Missing value for input variable `topic`\n\nTroubleshooting URL: https://docs.langchain.com/…"),
  probeD: text("error: Missing value for input variable `\"name\": \"ชื่อ\"`\n\nTroubleshooting URL: https://docs.langchain.com/…"),
};
