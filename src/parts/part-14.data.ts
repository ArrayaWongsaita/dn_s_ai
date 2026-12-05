import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {"course": "llm-api", "part": 14, "slug": "langchain-cli-chat", "title": "แชทในเทอร์มินัลด้วย LangChain", "language": "th", "slideCount": 31};

export const topics: Topics = {"topics": [{"id": "tool", "section": "ลูป tool: หลายใบในหนึ่งรอบ", "title": "ลูป tool: หลายใบในหนึ่งรอบ", "components": ["tool_calls array", "for", "push response", "invoke again"]}, {"id": "chat", "section": "ลูปแชท: จำและปิดให้จบ", "title": "ลูปแชท: จำและปิดให้จบ", "components": ["question", "messages outside", "inner loop", "rl.close"]}]};

// src/lessons/02-langchain-basics/16-langchain-cli-chat.ts on the solutions branch, as it is.
const LESSON = "import readline from \"node:readline/promises\";\nimport { stdin, stdout } from \"node:process\";\nimport { HumanMessage, SystemMessage } from \"@langchain/core/messages\";\nimport type { BaseMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 16: CLI chat ด้วย LangChain\n *\n * เทียบกับ lesson 07:\n * - 07 เขียน tool loop + JSON.parse + ToolMessage เอง\n * - 16 ใช้ bindTools() + ToolMessage จาก LangChain\n *\n * รัน: pnpm run 16\n * พิมพ์ exit เพื่อออก\n */\n\nconst llmWithTools = llm.bindTools([calculateTool]);\n\nconst rl = readline.createInterface({ input: stdin, output: stdout });\n\nconst messages: BaseMessage[] = [\n  new SystemMessage(\n    \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ และถ้ามีการคำนวณเลขให้เรียก tool calculate เสมอ\",\n  ),\n];\n\nconsole.log('CLI chat (LangChain) พร้อมแล้ว — พิมพ์คำถาม หรือ \"exit\" เพื่อออก\\n');\n\nwhile (true) {\n  let input: string;\n\n  try {\n    input = (await rl.question(\"คุณ: \")).trim();\n  } catch {\n    break; // stdin ถูกปิด (Ctrl+D หรือ pipe จบ)\n  }\n\n  if (!input) continue;\n  if (input === \"exit\" || input === \"quit\") break;\n\n  messages.push(new HumanMessage(input));\n\n  // วนจนโมเดลตอบเป็นข้อความปกติ (ไม่ขอเรียก tool แล้ว)\n  while (true) {\n    const response = await llmWithTools.invoke(messages);\n    messages.push(response);\n\n    const toolCalls = response.tool_calls ?? [];\n    if (toolCalls.length === 0) {\n      console.log(`AI: ${response.text}\\n`);\n      break;\n    }\n\n    // รัน tool ทุกตัวที่โมเดลขอ แล้วเก็บ ToolMessage ลง history\n    for (const toolCall of toolCalls) {\n      const toolMessage = await calculateTool.invoke(toolCall);\n      console.log(`  [tool] ${toolCall.name}(${JSON.stringify(toolCall.args)}) → ${toolMessage.text}`);\n      messages.push(toolMessage);\n    }\n  }\n}\n\nrl.close();\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 16 (pty) and src/probe/p14. Trimmed with "…" where a slide says so.
export const outputs: Record<string, Block> = {
  twoCalls: text("tool_calls: 2\n- calculate({\"a\":12,\"b\":8,\"operator\":\"+\"})\n- calculate({\"a\":7,\"b\":6,\"operator\":\"*\"})\n[tool] {\"expression\":\"12 + 8\",\"result\":20}\n[tool] {\"expression\":\"7 * 6\",\"result\":42}\nfinal: ผลลัพธ์ครับ\n\n- **(12 + 8) = 20**\n- **7 × 6 = 42**\n"),
  plainLlm: text("content: 123 × 45 = **5,535**\ntool_calls: []\n"),
  twoTurns: text("CLI chat (LangChain) พร้อมแล้ว — พิมพ์คำถาม หรือ \"exit\" เพื่อออก\n\nคุณ: 123 * 45 เท่ากับเท่าไร\n  [tool] calculate({\"a\":123,\"b\":45,\"operator\":\"*\"}) → {\"expression\":\"123 * 45\",\"result\":5535}\nAI: 123 × 45 = **5,535**\n\nคุณ: บวก 3 อีก\n  [tool] calculate({\"a\":5535,\"b\":3,\"operator\":\"+\"}) → {\"expression\":\"5535 + 3\",\"result\":5538}\nAI: 5,535 + 3 = **5,538**\n\nคุณ: exit\n"),
  noClose: text("คุณ: exit\nจบลูปแล้ว — แต่ยังไม่ได้เรียก rl.close()\n"),
};
