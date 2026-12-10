import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 30,
  "slug": "expense-cli",
  "title": "agent จดรายจ่ายลงฐานข้อมูลจริง",
  "language": "th",
  "slideCount": 28
};

export const topics: Topics = {
  topics: [
    { id: "act", section: "ให้โมเดลเลือกบัตรเอง", title: "ให้โมเดลเลือกบัตรเอง", tagline: "ประโยคเดียว → บัตรหนึ่งใบ → หนึ่งแถวในสมุด", components: ["tools 5 ใบ", "systemPrompt", "หนึ่งเทิร์น 4 ข้อความ", "คำตอบที่พิมพ์"] },
    { id: "thread", section: "หนึ่ง thread ตลอดการคุย", title: "หนึ่ง thread ตลอดการคุย", tagline: "เลขโต๊ะเดียว ลิ้นชักเดียว จำได้ทั้งบทสนทนา", components: ["thread_id", "checkpointer", "config นอกลูป"] },
    { id: "real", section: "ผลจริงที่ย้อนกลับไม่ได้", title: "ผลจริงที่ย้อนกลับไม่ได้", tagline: "ลบแล้วคือลบ และไม่มีใครถาม", components: ["delete_expense", "สมุดที่เปลี่ยนจริง", "ToolMessage จาก error"] },
  ],
};

// src/lessons/06-expense-cli/34-expense-cli.ts on the solutions branch, as it is.
const LESSON = "import readline from \"node:readline/promises\";\nimport { stdin, stdout } from \"node:process\";\nimport { HumanMessage } from \"@langchain/core/messages\";\nimport { MemorySaver } from \"@langchain/langgraph\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { expenseTools } from \"../../tools/expense.tool.js\";\n\n/**\n * Lesson 34: Expense CLI (ยังไม่มี permission ตอนลบ)\n *\n * agent มี CRUD ครบ → สั่งด้วยภาษาธรรมชาติได้\n * แต่ delete_expense ทำงานทันทีโดยไม่ถาม → ใช้เป็นบทเปรียบเทียบกับ 35-36\n *\n * รัน: pnpm run 34\n * พิมพ์ exit เพื่อออก\n */\n\nconst agent = createAgent({\n  model: llm,\n  tools: expenseTools,\n  systemPrompt: [\n    \"คุณเป็นผู้ช่วยจดรายจ่ายภาษาไทย\",\n    \"ตอบสั้น ๆ กระชับ\",\n    \"ถ้าผู้ใช้บอกจำนวนเงิน ให้แปลงเป็นตัวเลขบาท\",\n    \"ใช้ summarize_expenses เมื่อถูกถามยอดรวม\",\n  ].join(\"\\n\"),\n  checkpointer: new MemorySaver(),\n});\n\nconst config = { configurable: { thread_id: \"expense-cli-1\" } };\nconst rl = readline.createInterface({ input: stdin, output: stdout });\n\nconsole.log('Expense CLI พร้อมแล้ว — พิมพ์รายการ หรือ \"exit\" เพื่อออก\\n');\n\nwhile (true) {\n  let input: string;\n\n  try {\n    input = (await rl.question(\"คุณ: \")).trim();\n  } catch {\n    break;\n  }\n\n  if (!input) continue;\n  if (input === \"exit\" || input === \"quit\") break;\n\n  const result = await agent.invoke(\n    { messages: [new HumanMessage(input)] },\n    config,\n  );\n\n  console.log(`AI: ${result.messages.at(-1)?.text}\\n`);\n}\n\nrl.close();\n";
const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = { lesson: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 34 on SQLite prisma/dev.db, and the Part's own trial programs.
// Cuts are marked with "…" on the slide, which says so in its notice.
export const outputs: Record<string, Block> = {
  lesson: text("AI: บันทึกแล้ว: ข้าวผัด 120 บาท (หมวดอาหาร)"),
  run3: text("Expense CLI พร้อมแล้ว — พิมพ์รายการ หรือ \"exit\" เพื่อออก\nคุณ: วันนี้กินข้าวผัดไป 120 บาท\nAI: บันทึกแล้ว: ข้าวผัด 120 บาท (หมวดอาหาร)\nคุณ: จ่ายอะไรไปบ้าง\nAI: รายการล่าสุด:\n- ข้าวผัด 120 บาท (อาหาร) — 4 ธ.ค. 2569\nมีรายการเดียวครับ\nคุณ: รวมทั้งหมดเท่าไหร่\nAI: รวมทั้งหมด 120 บาท (หมวดอาหาร 120 บาท)"),
  trace: text("messages ทั้งหมด: 4\n1. human\n   วันนี้กินก๋วยเตี๋ยว 65 บาท\n2. ai → add_expense({\"title\":\"ก๋วยเตี๋ยว\",\"amountBaht\":65,\"category\":\"อาหาร\"})\n3. tool\n   {\"id\":5,\"title\":\"ก๋วยเตี๋ยว\",\"amountBaht\":65,\"category\":\"อาหาร\",…}\n4. ai\n   บันทึกแล้ว: ก๋วยเตี๋ยว 65 บาท (อาหาร)"),
  probeG: text("AI: บันทึกแล้ว: ข้าวผัด 120 บาท (วันนี้)\nแถวในสมุดก่อน: 1\nแถวในสมุดหลัง: 1"),
  deleteRun: text("Expense CLI พร้อมแล้ว — พิมพ์รายการ หรือ \"exit\" เพื่อออก\nคุณ: ซื้อกาแฟ 65 บาท\nAI: บันทึกแล้ว: กาแฟ 65 บาท (หมวดอาหารและเครื่องดื่ม)\nคุณ: ลบรายการกาแฟทิ้ง\nAI: ลบรายการกาแฟ 65 บาทแล้ว"),
  ledger: text("สมุดบัญชีตอนนี้: 1 แถว\n[\n  {\n    id: 9,\n    title: 'ข้าวผัด',\n    amountSatang: 12000,\n    category: 'อาหาร',\n    …\n  }\n]"),
  missingId: text("messages ทั้งหมด: 4\n1. human\n   ลบรายการ id 999 ทิ้ง\n2. ai → delete_expense\n3. tool\n   PrismaClientKnownRequestError: Invalid `prisma.expense.delete()` invocation in …/src/services/\n4. ai\n   ไม่พบรายการ id 999 ในระบบ จึงลบไม่ได้ครับ (อาจถูกลบไปแล้วหรือ id ไม่ถูกต้อง) ต้องการให้ดูรายการล่าสุดเพื่อหา id ที่ต้องการไหมครับ"),
};
