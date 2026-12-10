import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 31,
  "slug": "expense-delete-approval",
  "title": "อนุมัติก่อนลบรายการ",
  "language": "th",
  "slideCount": 29
};

export const topics: Topics = {
  topics: [
    { id: 'gate', section: 'ประตูที่ล็อกไว้ที่ delete_expense', title: 'ประตูที่ล็อกไว้ที่ delete_expense', components: ['humanInTheLoopMiddleware', 'interruptOn', 'allowedDecisions', 'description'] },
    { id: 'pause', section: 'หยุดก่อนลบ: อ่าน __interrupt__', title: 'หยุดก่อนลบ: อ่าน __interrupt__', components: ['__interrupt__', 'guard'] },
    { id: 'resume', section: 'อนุมัติแล้วลบจริง: resume + เก็บกวาด', title: 'อนุมัติแล้วลบจริง: resume + เก็บกวาด', components: ['Command({ resume })', 'reject', 'deleteMany'] },
  ],
};

// src/lessons/06-expense-cli/35-expense-cli-delete-approval.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { Command, MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent, humanInTheLoopMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { prisma } from \"../../configs/prisma.config.js\";\nimport { expenseTools } from \"../../tools/expense.tool.js\";\nimport {\n  addExpense,\n  listExpenses,\n} from \"../../services/expense.service.js\";\n\n/**\n * Lesson 35: Expense CLI + ขออนุมัติก่อนลบ\n *\n * เพิ่ม humanInTheLoopMiddleware เฉพาะ delete_expense\n * - add / list / update ทำงานทันที\n * - delete ต้อง approve ก่อน\n *\n * บทนี้เป็นแบบ scripted: สร้างรายการ → สั่งลบ → approve\n * บท 36 จะทำ CLI จริงที่ถาม y/n\n */\n\nconst seeded = await addExpense({\n  title: \"รายการทดสอบลบ\",\n  amountBaht: 50,\n  category: \"test\",\n});\n\nconst hitlMiddleware = humanInTheLoopMiddleware({\n  interruptOn: {\n    delete_expense: {\n      allowedDecisions: [\"approve\", \"reject\"],\n      description: \"⚠️ ต้องอนุมัติก่อนลบรายการ\",\n    },\n  },\n});\n\nconst agent = createAgent({\n  model: llm,\n  tools: expenseTools,\n  systemPrompt:\n    \"คุณเป็นผู้ช่วยจดรายจ่ายภาษาไทย ใช้ delete_expense เมื่อถูกขอให้ลบ\",\n  middleware: [hitlMiddleware],\n  checkpointer: new MemorySaver(),\n});\n\nconst config = { configurable: { thread_id: \"expense-hitl-demo\" } };\n\n// ---------- รอบที่ 1: ขอลบ → ถูก pause ----------\nconst pending = await agent.invoke(\n  {\n    messages: [new HumanMessage(`ลบรายการ id ${seeded.id} ให้หน่อย`)],\n  },\n  config,\n);\n\nif (!pending.__interrupt__?.length) {\n  // โมเดลไม่ได้เรียก delete_expense → ไม่มีอะไรรออนุมัติ ห้าม resume\n  console.log(\"โมเดลไม่ได้ขอลบ:\", pending.messages.at(-1)?.text);\n} else {\n  console.log(\"interrupt:\");\n  console.dir(pending.__interrupt__, { depth: null });\n\n  // ---------- รอบที่ 2: อนุมัติ ----------\n  const resumed = await agent.invoke(\n    new Command({ resume: { decisions: [{ type: \"approve\" }] } }),\n    config,\n  );\n\n  console.log(\"\\nAI:\", resumed.messages.at(-1)?.text);\n}\n\n// เก็บกวาด: ถ้ารายการตัวอย่างยังไม่ถูกลบ (เช่นโมเดลไม่ได้เรียก tool) ให้ลบทิ้ง\nawait prisma.expense.deleteMany({ where: { id: seeded.id } });\n\nconst remaining = await listExpenses({ limit: 5 });\nconsole.log(\n  \"รายการที่ยังเหลือ:\",\n  remaining.map((row) => `${row.id}:${row.title}`),\n);\n";
const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p31. Long outputs are cut with "…" and a notice on the slide.
export const outputs: Record<string, Block> = {
  interrupt: text("value: {\n  actionRequests: [\n    { name: 'delete_expense', args: { id: 7 },\n      description: '⚠️ ต้องอนุมัติก่อนลบรายการ' }\n  ],\n  reviewConfigs: [\n    { actionName: 'delete_expense',\n      allowedDecisions: [ 'approve', 'reject' ] }\n  ]\n}"),
  pauseProof: text("interrupt: true\nตอนหยุด แถวยังอยู่: true"),
  lessonRun: text("AI: ลบรายการเรียบร้อยแล้วครับ ✅\n\n- **id:** 7\n- **ชื่อรายการ:** รายการทดสอบลบ\n- **จำนวนเงิน:** 50 บาท\n- **หมวดหมู่:** test\n\n…\nรายการที่ยังเหลือ: []"),
  noGate: text("__interrupt__: undefined\nAI: ลบรายการเรียบร้อยแล้วค่ะ 🗑️\n\n- id: 8\n- ชื่อ: กาแฟทดสอบลบ\n- จำนวน: 65 บาท\n\n…\nแถวในฐานข้อมูล: หายไปแล้ว"),
  noInterrupt: text("__interrupt__: undefined\nAI: สวัสดีครับ 🙏 ผมเป็นผู้ช่วยจดรายจ่าย ไม่สามารถดูสภาพอากาศได้ครับ …\n\nหลัง resume:\n__interrupt__: undefined\nlast: สวัสดีครับ 🙏 ผมเป็นผู้ช่วยจดรายจ่าย …\nจำนวนข้อความ: 2"),
  reject: text("interrupt: true\nAI: รายการ id 10 ยังไม่ได้ถูกลบนะครับ\n    — ระบบแจ้งว่าไม่ได้รับการอนุมัติให้ลบรายการนี้\n\n…\nแถวในฐานข้อมูล: ยังอยู่: กาแฟที่ยังไม่ลบ"),
  p2025: text("interrupt: true\nตอนหยุด แถวยังอยู่: true\nAI ลบแล้ว: true\nเก็บกวาดด้วย delete → P2025"),
};
