import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 79,
  "slug": "content-blocks",
  "title": "contentBlocks: อ่านคำตอบเป็นบล็อกที่มีชนิด",
  "language": "th",
  "slideCount": 25
};

export const topics: Topics = {
  "topics": [
    {
      "id": "blocks",
      "section": "contentBlocks: เปิดคำตอบดูทีละชิ้น",
      "title": "contentBlocks: เปิดคำตอบดูทีละชิ้น",
      "components": [
        "content",
        "contentBlocks",
        "text"
      ]
    },
    {
      "id": "read",
      "section": "อ่านบล็อกให้ถูก",
      "title": "อ่านบล็อกให้ถูก",
      "components": [
        "text",
        "reasoning",
        "tool_call"
      ]
    }
  ]
};

// src/lessons/14-agent-advanced/85-content-blocks.ts on the solutions branch, as it is (22 lines).
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 85: Standard content blocks\n *\n * LangChain v1 มี contentBlocks ที่ normalize เนื้อหาจากหลาย provider\n * (text / reasoning / tool call / citation) ให้เป็นรูปแบบเดียวกัน\n *\n * ใช้เมื่อต้องอ่าน reasoning หรือ metadata ของคำตอบแบบ provider-agnostic\n */\n\nconst response = await llm.invoke([\n  new HumanMessage(\"ช่วยคำนวณ 17 * 23 แล้วอธิบายสั้น ๆ\"),\n]);\n\nconsole.log(\"text:\", response.text);\nconsole.log(\"\\ncontentBlocks:\");\nconsole.dir(response.contentBlocks, { depth: null });\n\nconsole.log(\"\\nadditional_kwargs:\");\nconsole.dir(response.additional_kwargs, { depth: null });\n";

// src/probe/p79/d-read-all.ts, as it is.
const READ_ALL = "import { HumanMessage } from \"@langchain/core/messages\";\nimport type { BaseMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\n\n/**\n * โค้ดทดลอง: ไล่ทุกบล็อกแล้วอ่านช่องให้ตรงกับ type\n *\n * ต่างจากการหยิบบล็อกแรก: ตัวนี้เดินทั้งกอง\n * แล้วเลือกช่องให้ตรงกับชนิดของบล็อก (text / tool_call / อื่น ๆ)\n * รันสองครั้ง: คำตอบล้วน กับ คำตอบที่ครัวเขียนใบเบิก tool\n */\n\nfunction readBlocks(message: BaseMessage) {\n  console.log(\"blocks:\", message.contentBlocks.length);\n  for (const block of message.contentBlocks) {\n    if (block.type === \"text\") console.log(\"  ข้อความ:\", block.text.split(\"\\n\")[0]);\n    else if (block.type === \"tool_call\") console.log(\"  ใบเบิก:\", block.name, block.args);\n    else console.log(\"  ชนิดอื่น:\", block.type);\n  }\n}\n\nconst plain = await llm.invoke([new HumanMessage(\"17 * 23 เท่ากับเท่าไร ตอบบรรทัดเดียว\")]);\nconsole.log(\"คำตอบล้วน:\");\nreadBlocks(plain);\n\nconst withTools = await llm.bindTools([calculateTool]).invoke([\n  new HumanMessage(\"ใช้เครื่องมือ calculate คูณ 17 กับ 23 ให้หน่อย\"),\n]);\nconsole.log(\"คำตอบที่มีใบเบิก:\");\nreadBlocks(withTools);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

// `lesson` and `readAll` are one file each; `lines` on the slide picks the excerpt.
export const listings: Record<string, Listing> = { lesson: ts(LESSON), readAll: ts(READ_ALL) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash through the gateway): the lesson’s printouts,
// and scripts written for this Part (not in the repo) — their slides carry that notice.
// Long lines are cut with "…".
export const outputs: Record<string, Block> = {
  blocks: text("contentBlocks:\n[\n  {\n    type: 'text',\n    text: '17 × 23 = **391**\\n' +\n      …\n  }\n]"),
  lesson: text("additional_kwargs:\n{\n  function_call: undefined,\n  tool_calls: undefined,\n  reasoning_content: 'We need answer Thai. Compute 17*23=391. Explain briefly. …'\n}"),
  toolBlock: text("content: \"\"\ntext: \"\"\ncontentBlocks.length: 1\n[\n  {\n    type: 'tool_call',\n    …\n    name: 'calculate',\n    args: { a: 17, b: 23, operator: '*' }\n  }\n]"),
  firstBlock: text("text: \"\"\ncontentBlocks[0].type → tool_call\ncontentBlocks[0].text → undefined"),
  noReasoning: text("types: text\nบล็อก reasoning: undefined\nmodel_provider: openai\n\nadditional_kwargs.reasoning_content:\nWe need answer in Thai. Need compute 17*23 = 391. Explain short. …"),
  readAll: text("คำตอบล้วน:\nblocks: 1\n  ข้อความ: 391\nคำตอบที่มีใบเบิก:\nblocks: 1\n  ใบเบิก: calculate { a: 17, b: 23, operator: '*' }"),
};
