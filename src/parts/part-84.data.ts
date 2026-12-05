import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 84,
  "slug": "deep-agent-basic",
  "title": "Deep Agent เบื้องต้น",
  "language": "th",
  "slideCount": 42
};

export const topics: Topics = {
  topics: [
    { id: 'harness', section: 'Deep agent คือ agent harness', title: 'Deep agent คือ agent harness', components: ['model', 'tools', 'systemPrompt', 'kit'] },
    { id: 'bag', section: 'ในกระเป๋ามีอะไร', title: 'ในกระเป๋ามีอะไร', components: ['กระดานจด', 'task', 'โน้ตสรุป'] },
    { id: 'run', section: 'ลองรัน: กระเป๋าเปลี่ยนอะไร', title: 'ลองรัน: กระเป๋าเปลี่ยนอะไร', components: ['createAgent', 'createDeepAgent', 'ไฟล์ใน state'] },
    { id: 'defaults', section: 'ค่าเริ่มต้นที่ต้องรู้', title: 'ค่าเริ่มต้นที่ต้องรู้', components: ['model', 'planning'] },
  ],
};

// src/lessons/16-deep-agents/90-deep-agent-basic.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createDeepAgent } from \"deepagents\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Lesson 90: Deep Agents เบื้องต้น\n *\n * Deep Agents = agent harness ที่เพิ่มความสามารถเหนือ createAgent:\n * - virtual filesystem (write_file/read_file)\n * - subagents (tool task)\n * - context summarization\n *\n * หมายเหตุ: ใน deepagents 1.17 การวางแผน (write_todos) ไม่ได้เปิดเป็นค่าเริ่มต้นแล้ว\n * ต้องเพิ่ม todoListMiddleware() เอง (ดู lesson 91)\n *\n * เริ่มจาก basic ก่อน: model + tools + systemPrompt\n */\n\nconst agent = await createDeepAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt:\n    \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ และใช้ tool calculate เมื่อต้องคำนวณ\",\n});\n\nconst result = await agent.invoke({\n  messages: [new HumanMessage(\"ช่วยคำนวณ 123 * 45 แล้วสรุปสั้น ๆ\")],\n});\n\nconsole.log(\"messages:\", result.messages.length);\nconsole.log(\"final:\", result.messages.at(-1)?.text);";

// src/probe/p84/01-tools-seen.ts, as it is.
const DUMP_TOOLS = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createDeepAgent } from \"deepagents\";\nimport { createMiddleware } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe 84-01: what tools does the model actually see inside a basic deep agent?\n * We add our own middleware (Part 27) that prints request.tools — the deck of\n * cards the kitchen is handed on every model call. Second run passes tools: []\n * to see whether the built-in cards can be removed that way.\n */\n\nconst seen: string[] = [];\n\nconst dumpTools = createMiddleware({\n  name: \"dumpTools\",\n  wrapModelCall: (request, handler) => {\n    seen.push(request.tools.map((t) => t.name).join(\", \"));\n    return handler(request);\n  },\n});\n\nasync function run(tools: typeof calculateTool[]) {\n  seen.length = 0;\n  const agent = await createDeepAgent({\n    model: llm,\n    tools,\n    systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n    middleware: [dumpTools],\n  });\n  const result = await agent.invoke({\n    messages: [new HumanMessage(\"2+2 เท่ากับเท่าไร\")],\n  });\n  console.log(\"tools passed:\", tools.length);\n  console.log(\"tools seen  :\", seen[0]);\n  console.log(\"messages:\", result.messages.length);\n  console.log(\"final:\", result.messages.at(-1)?.text);\n}\n\nawait run([calculateTool]);\nconsole.log(\"\");\nawait run([]);";

// src/probe/p84/02-forgot-model.ts, as it is.
const FORGOT_MODEL = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createDeepAgent } from \"deepagents\";\n\n/**\n * Probe 84-02: forget `model` — createDeepAgent has a default model, but it is\n * an Anthropic name our OpenAI-compatible endpoint does not serve.\n */\n\ntry {\n  const agent = createDeepAgent({\n    tools: [],\n    systemPrompt: \"ตอบสั้น ๆ\",\n  });\n\n  const result = await agent.invoke({\n    messages: [new HumanMessage(\"สวัสดี\")],\n  });\n\n  console.log(\"final:\", result.messages.at(-1)?.text);\n} catch (error) {\n  console.log(\"name:\", (error as Error).name);\n  console.log(\"message:\", (error as Error).message);\n}";

// src/probe/p84/03-write-todos.ts, as it is.
const WRITE_TODOS = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { createDeepAgent } from \"deepagents\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe 84-03: the docs say deep agents can plan with write_todos, but in\n * deepagents 1.17.1 the todo middleware is NOT on by default. Ask it to plan\n * first and watch what it does.\n */\n\nconst agent = await createDeepAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n});\n\nconst result = await agent.invoke({\n  messages: [\n    new HumanMessage(\n      \"ช่วยใช้ write_todos วางแผนก่อน แล้วค่อยคำนวณ 123 * 45 ให้หน่อย\",\n    ),\n  ],\n});\n\nfor (const message of result.messages) {\n  const text = message.text;\n  const calls = \"tool_calls\" in message ? (message.tool_calls ?? []) : [];\n  console.log(`[${message.getType()}]`, text ? text.slice(0, 120) : \"(ไม่มีข้อความ)\");\n  for (const call of calls) {\n    console.log(\"  tool:\", call.name, JSON.stringify(call.args));\n  }\n}\n\nconsole.log(\"messages:\", result.messages.length);";

// src/probe/p84/04-plain-vs-deep.ts, as it is.
const PLAIN_VS_DEEP = "import { existsSync } from \"node:fs\";\nimport { HumanMessage } from \"@langchain/core/messages\";\nimport { createDeepAgent } from \"deepagents\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * Probe 84-04: same model, same tool, same question — one plain agent\n * (Part 15) and one deep agent. The deep agent has a file cabinet it was\n * never given, and the file it writes lives in the run's state, not on disk.\n */\n\nconst question =\n  \"ช่วยจดโน้ตว่า 'ซื้อนมและไข่' ลงไฟล์ /notes.md แล้วอ่านกลับมาให้ดูหน่อย\";\n\nconst plain = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n});\n\nconst plainResult = await plain.invoke({\n  messages: [new HumanMessage(question)],\n});\n\nconsole.log(\"== createAgent ==\");\nconsole.log(\"messages:\", plainResult.messages.length);\nfor (const message of plainResult.messages) {\n  const calls = \"tool_calls\" in message ? (message.tool_calls ?? []) : [];\n  for (const call of calls) console.log(\"  tool:\", call.name, JSON.stringify(call.args));\n}\nconsole.log(\"final:\", plainResult.messages.at(-1)?.text);\n\nconst deep = await createDeepAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n});\n\nconst deepResult = await deep.invoke({\n  messages: [new HumanMessage(question)],\n});\n\nconsole.log(\"\\n== createDeepAgent ==\");\nconsole.log(\"messages:\", deepResult.messages.length);\nfor (const message of deepResult.messages) {\n  const calls = \"tool_calls\" in message ? (message.tool_calls ?? []) : [];\n  for (const call of calls) console.log(\"  tool:\", call.name, JSON.stringify(call.args));\n}\nconsole.log(\"final:\", deepResult.messages.at(-1)?.text);\nconsole.log(\"files:\", Object.keys((deepResult as { files?: Record<string, unknown> }).files ?? {}));\nconsole.log(\"exists on disk:\", existsSync(\"notes.md\"), existsSync(\"/notes.md\"));";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  dumpTools: ts(DUMP_TOOLS),
  forgotModel: ts(FORGOT_MODEL),
  writeTodos: ts(WRITE_TODOS),
  plainVsDeep: ts(PLAIN_VS_DEEP),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash). Outputs marked "…" are cut.
export const outputs: Record<string, Block> = {
  lesson: text(
    "messages: 4\nfinal: 123 × 45 = **5,535**",
  ),
  toolsSeen: text(
    "tools seen  : calculate, ls, read_file, write_file, edit_file, delete, glob, grep, task",
  ),
  toolsEmpty: text(
    "tools passed: 0\ntools seen  : ls, read_file, write_file, edit_file, delete, glob, grep, task",
  ),
  plain: text(
    "== createAgent ==\nmessages: 2\nfinal: ขออภัยครับ ผมมีแค่เครื่องมือคำนวณเลข …",
  ),
  deep: text(
    "== createDeepAgent ==\nmessages: 6\n  tool: write_file {\"file_path\":\"/notes.md\",\"content\":\"- ซื้อนมและไข่\\n\"}\n  tool: read_file {\"file_path\":\"/notes.md\",\"offset\":0,\"limit\":100}\nfinal: จดโน้ตลง `/notes.md` แล้วครับ …\nfiles: [ '/notes.md' ]\nexists on disk: false false",
  ),
  forgotModel: text(
    "name: Error\nmessage: Unable to import @langchain/anthropic. Please install with `npm install @langchain/anthropic` or `pnpm install @langchain/anthropic`",
  ),
  writeTodos: text(
    "[human] ช่วยใช้ write_todos วางแผนก่อน แล้วค่อยคำนวณ 123 * 45 ให้หน่อย\n[ai] ฉันไม่มีเครื่องมือ `write_todos` ในชุดเครื่องมือที่มี (มีแค่คำนวณ/จัดการไฟล์) แต่จัดแผนให้ในข้อความแทนนะครับ\n…\n  tool: calculate {\"a\":123,\"b\":45,\"operator\":\"*\"}\n[tool] {\"expression\":\"123 * 45\",\"result\":5535}\n[ai] **ผลลัพธ์: 123 × 45 = 5,535**\n…\nmessages: 4",
  ),
};
