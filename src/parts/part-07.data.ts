import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 7,
  "slug": "cli-chat",
  "title": "แชทในเทอร์มินัล",
  "language": "th",
  "slideCount": 35
};

export const topics: Topics = {
  topics: [
    {
      id: 'readline',
      section: 'รับคำถามจากคีย์บอร์ด',
      title: 'รับคำถามจากคีย์บอร์ด',
      components: ['createInterface', 'question + await', 'ตรวจข้อความ', 'rl.close()'],
    },
    {
      id: 'history',
      section: 'จำบทสนทนา',
      title: 'จำบทสนทนา',
      components: ['messages นอกลูป', 'push user', 'push assistant'],
    },
    {
      id: 'loops',
      section: 'สองลูปซ้อนกัน',
      title: 'สองลูปซ้อนกัน',
      components: ['chat() + tools', 'runTool', 'assistant + tool', 'break'],
    },
  ],
};

// src/lessons/01-api-basics/07-cli-chat.ts on the solutions branch, as it is.
const LESSON = "import readline from \"node:readline/promises\";\nimport { stdin, stdout } from \"node:process\";\nimport { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\nimport {\n  calculatorArgsSchema,\n  calculatorTool,\n} from \"../../tools/calculator.tool.js\";\nimport { calculate } from \"../../services/calculator.service.js\";\n\n/**\n * Lesson 07: CLI chat + calculator tool\n *\n * รัน: pnpm run 07\n * ตัวอย่าง: \"123 * 45 เท่ากับเท่าไร\" แล้ว Enter\n * พิมพ์ exit เพื่อออก\n *\n * สิ่งที่ได้เรียน:\n * - รับ input จาก terminal ด้วย readline\n * - เก็บ history ไว้คุยต่อเนื่อง\n * - tool loop: โมเดลขอเรียก calculate → เรารัน → ส่งผลกลับ → โมเดลตอบ\n */\n\ntype ToolCall = {\n  id: string;\n  type: \"function\";\n  function: { name: string; arguments: string };\n};\n\ntype ChatMessage = {\n  role: \"system\" | \"user\" | \"assistant\" | \"tool\";\n  content: string | null;\n  tool_calls?: ToolCall[];\n  tool_call_id?: string;\n};\n\nasync function chat(messages: ChatMessage[]) {\n  const response = await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages,\n    tools: [calculatorTool],\n    tool_choice: \"auto\",\n    temperature: 0,\n  });\n\n  return response.data.choices[0];\n}\n\nasync function runTool(toolCall: ToolCall) {\n  if (toolCall.function.name !== \"calculate\") {\n    return { error: `ไม่รู้จัก tool: ${toolCall.function.name}` };\n  }\n\n  // arguments มาเป็น string ของ JSON → parse + validate ด้วย zod\n  const args = calculatorArgsSchema.parse(\n    JSON.parse(toolCall.function.arguments),\n  );\n  const result = calculate(args);\n\n  console.log(\"  [tool] calculate →\", result);\n  return result;\n}\n\nconst rl = readline.createInterface({ input: stdin, output: stdout });\n\nconst messages: ChatMessage[] = [\n  {\n    role: \"system\",\n    content:\n      \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ และถ้ามีการคำนวณเลขให้เรียก tool calculate เสมอ\",\n  },\n];\n\nconsole.log('CLI chat พร้อมแล้ว — พิมพ์คำถาม หรือ \"exit\" เพื่อออก\\n');\n\nwhile (true) {\n  let input: string;\n\n  try {\n    input = (await rl.question(\"คุณ: \")).trim();\n  } catch {\n    break; // stdin ถูกปิด (Ctrl+D หรือ pipe จบ)\n  }\n\n  if (!input) continue;\n  if (input === \"exit\" || input === \"quit\") break;\n\n  messages.push({ role: \"user\", content: input });\n\n  // วนจนกว่าโมเดลจะตอบเป็นข้อความปกติ (ไม่ขอเรียก tool แล้ว)\n  while (true) {\n    const choice = await chat(messages);\n    const message = choice.message;\n    messages.push(message);\n\n    // เช็คจาก tool_calls โดยตรง (บาง provider ส่ง finish_reason = \"stop\" มาด้วย)\n    if (!message.tool_calls?.length) {\n      console.log(`AI: ${message.content}\\n`);\n      break;\n    }\n\n    for (const toolCall of message.tool_calls ?? []) {\n      const result = await runTool(toolCall);\n\n      messages.push({\n        role: \"tool\",\n        tool_call_id: toolCall.id,\n        content: JSON.stringify(result),\n      });\n    }\n  }\n}\n\nrl.close();";

// src/probe/p07/echo.ts and history-print.ts: probes written for this Part (not in the repo), as they are.
const ECHO = "import readline from \"node:readline/promises\";\nimport { stdin, stdout } from \"node:process\";\n\n/** โปรแกรมเล็กสุดที่ \"รอพิมพ์\" ได้: รับบรรทัดหนึ่ง แล้วพิมพ์กลับ จนกว่าจะพิมพ์ exit */\n\nconst rl = readline.createInterface({ input: stdin, output: stdout });\n\nconst loop = async () => {\n  while (true) {\n    const input = (await rl.question(\"คุณ: \")).trim();\n    if (input === \"exit\") break;\n    console.log(`ได้ยิน: ${input}`);\n  }\n  rl.close();\n};\n\nawait loop();";

const HISTORY = "import { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\nimport {\n  calculatorArgsSchema,\n  calculatorTool,\n} from \"../../tools/calculator.tool.js\";\nimport { calculate } from \"../../services/calculator.service.js\";\n\n/**\n * Probe: history ที่โตขึ้นจริง ๆ — พิมพ์ role ของทุกใบหลังจบแต่ละคำถาม\n * ใช้โครงเดียวกับ lesson 07 แต่ถามสองคำถามแทนการรอคีย์บอร์ด\n */\n\ntype ToolCall = {\n  id: string;\n  type: \"function\";\n  function: { name: string; arguments: string };\n};\n\ntype Msg = {\n  role: \"system\" | \"user\" | \"assistant\" | \"tool\";\n  content: string | null;\n  tool_calls?: ToolCall[];\n  tool_call_id?: string;\n};\n\nasync function chat(messages: Msg[]) {\n  const response = await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages,\n    tools: [calculatorTool],\n    tool_choice: \"auto\",\n    temperature: 0,\n  });\n\n  return response.data.choices[0].message;\n}\n\nconst messages: Msg[] = [\n  { role: \"system\", content: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\" },\n];\n\nconst questions = [\"5 * 7 เท่ากับเท่าไร\", \"บวก 3 อีก\"];\n\nfor (const [i, question] of questions.entries()) {\n  messages.push({ role: \"user\", content: question });\n\n  while (true) {\n    const message = await chat(messages);\n    messages.push(message);\n\n    if (!message.tool_calls?.length) break;\n\n    for (const call of message.tool_calls) {\n      const args = calculatorArgsSchema.parse(\n        JSON.parse(call.function.arguments),\n      );\n      messages.push({\n        role: \"tool\",\n        tool_call_id: call.id,\n        content: JSON.stringify(calculate(args)),\n      });\n    }\n  }\n\n  console.log(`หลังคำถามที่ ${i + 1}: ${messages.map((m) => m.role).join(\", \")}`);\n}";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  echo: ts(ECHO),
  history: ts(HISTORY),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. The lesson needs stdin, so expect drove it through a pty and typed the lines;
// the pty echoes a typed line with an extra newline, collapsed here. Anything cut is marked with "…".
// turns: turns 1-2 of the lesson (turn 3, which recalls the conversation, is cut; the banner too).
// crash: the real trace of probe no-catch, from the error line on (the throw site and the probe's path are cut).
// noHistory: probe no-history, the same two questions with messages rebuilt on each one.
export const outputs: Record<string, Block> = {
  lesson: text("  [tool] calculate → { expression: '123 * 45', result: 5535 }"),
  echo: text("คุณ: สวัสดีครับ\nได้ยิน: สวัสดีครับ\nคุณ: exit"),
  history: text("หลังคำถามที่ 1: system, user, assistant, tool, assistant\nหลังคำถามที่ 2: system, user, assistant, tool, assistant, user, assistant, tool, assistant"),
  turns: text("คุณ: 5 * 7 เท่ากับเท่าไร\n  [tool] calculate → { expression: '5 * 7', result: 35 }\nAI: 5 × 7 = 35\n\nคุณ: บวก 3 อีก\n  [tool] calculate → { expression: '35 + 3', result: 38 }\nAI: 35 + 3 = 38\n…"),
  crash: text("Error [ERR_USE_AFTER_CLOSE]: readline was closed\n    at [kQuestion] (node:internal/readline/interface:453:13)\n    at node:readline/promises:56:22\n    at new Promise (<anonymous>)\n    at Interface.question (node:readline/promises:31:12)\n    …"),
  noHistory: text("คุณ: 5 * 7 เท่ากับเท่าไร\n  [tool] calculate → { expression: '5 * 7', result: 35 }\nAI: 5 × 7 = 35\n\nคุณ: บวก 3 อีก\nAI: ต้องการบวก 3 เข้ากับเลขอะไรครับ? ขอเลขตั้งต้นด้วยนะครับ"),
};
