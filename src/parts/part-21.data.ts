import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 21,
  "slug": "agent-postgres",
  "title": "จำข้ามโปรเซสด้วย Postgres",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'saver', section: 'PostgresSaver: ตู้เก็บความจำหลังร้าน', title: 'PostgresSaver: ตู้เก็บความจำหลังร้าน', components: ['connection string', 'fromConnString', 'checkpointer'] },
    { id: 'setup', section: 'setup + end: เตรียมตู้และปิดตู้', title: 'setup + end: เตรียมตู้และปิดตู้', components: ['setup', '4 ตาราง', 'end'] },
    { id: 'resume', section: 'resume: ปิดโปรเซสแล้วคุยต่อ', title: 'resume: ปิดโปรเซสแล้วคุยต่อ', components: ['PostgresSaver ใหม่', 'thread_id เดิม', 'deleteThread'] },
  ],
};

// src/lessons/04-memory/23-agent-postgres-setup.ts on the solutions branch, as it is.
const LESSON23 = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { PostgresSaver } from \"@langchain/langgraph-checkpoint-postgres\";\nimport { createAgent } from \"langchain\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { calculateTool } from \"../../tools/calculator.langchain.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 23: Postgres checkpointer — setup\n *\n * MemorySaver เก็บใน RAM → ปิดโปรเซสหาย\n * PostgresSaver เก็บ checkpoint ลง Postgres → อยู่ข้ามโปรเซส\n *\n * ขั้นตอน:\n * 1. ต่อ Postgres ด้วย connection string\n * 2. เรียก setup() ครั้งแรกเพื่อสร้างตาราง\n * 3. ส่ง checkpointer ให้ createAgent แล้วใช้ thread_id เหมือนเดิม\n *\n * หมายเหตุ: Postgres ใช้เก็บ checkpoint อย่างเดียว (ไม่ต้องมี pgvector)\n * งาน vector ทั้งหมดในคอร์สนี้ใช้ sqlite-vec\n */\n\nconst connectionString = env.LANGGRAPH_DATABASE_URL;\n\nconst checkpointer = PostgresSaver.fromConnString(connectionString);\n\n// สร้างตาราง checkpoints / checkpoint_blobs / checkpoint_writes / checkpoint_migrations\n// เรียกซ้ำได้ ไม่ error (idempotent)\nawait checkpointer.setup();\n\nconst agent = createAgent({\n  model: llm,\n  tools: [calculateTool],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer,\n});\n\nconst config = { configurable: { thread_id: \"pg-demo-1\" } };\n\nconst result = await agent.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่อนนท์ จำชื่อนี้ไว้นะ\")] },\n  config,\n);\n\nconsole.log(\"AI:\", result.messages.at(-1)?.text);\nconsole.log(\"(agent ไม่รู้ว่ามี Postgres — checkpointer เก็บ state ให้เบื้องหลัง)\");\nconsole.log(\"บันทึกลง Postgres แล้ว (thread: pg-demo-1)\");\n\nawait checkpointer.end();\n";

// src/lessons/04-memory/24-agent-postgres-resume.ts on the solutions branch, as it is.
const LESSON24 = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { PostgresSaver } from \"@langchain/langgraph-checkpoint-postgres\";\nimport { createAgent } from \"langchain\";\nimport pg from \"pg\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 24: Postgres — คุยต่อหลัง \"รีสตาร์ท\"\n *\n * จำลองการปิดโปรเซสแล้วเปิดใหม่:\n * - saver ตัวแรกเขียนบทสนทนาลง DB แล้วปิด\n * - saver ตัวใหม่ (เหมือนโปรเซสใหม่) อ่าน thread เดิมกลับมา\n *\n * จากนั้นตรวจดูว่ามี checkpoint อยู่ใน DB จริง\n */\n\nconst connectionString = env.LANGGRAPH_DATABASE_URL;\n\nconst threadId = \"pg-resume-1\";\nconst config = { configurable: { thread_id: threadId } };\n\n// ---------- รอบที่ 1: เขียนลง DB แล้วปิด connection ----------\nconst saver1 = PostgresSaver.fromConnString(connectionString);\nawait saver1.setup();\nawait saver1.deleteThread(threadId); // เริ่ม demo ใหม่ทุกครั้ง\n\nconst agent1 = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: saver1,\n});\n\nawait agent1.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่อนนท์ จำไว้ให้ดี\")] },\n  config,\n);\n\nawait saver1.end();\nconsole.log(\"รอบที่ 1: เขียนลง Postgres แล้ว ปิด connection\");\n\n// ---------- รอบที่ 2: เปิด saver ใหม่ เหมือนโปรเซสใหม่ ----------\nconst saver2 = PostgresSaver.fromConnString(connectionString);\nconst agent2 = createAgent({\n  model: llm,\n  tools: [],\n  systemPrompt: \"คุณเป็นผู้ช่วยภาษาไทย ตอบสั้น ๆ\",\n  checkpointer: saver2,\n});\n\nconst result = await agent2.invoke(\n  { messages: [new HumanMessage(\"ฉันชื่ออะไร\")] },\n  config,\n);\n\nconsole.log(\"รอบที่ 2 (saver ใหม่):\", result.messages.at(-1)?.text);\n\nawait saver2.end();\n\n// ---------- ตรวจตารางใน DB ----------\nconst client = new pg.Client({ connectionString });\nawait client.connect();\n\nconst checkpoints = await client.query(\n  \"SELECT count(*)::int AS count FROM checkpoints WHERE thread_id = $1\",\n  [threadId],\n);\n\nconsole.log(\"\\nDB check:\");\nconsole.log(\"- checkpoints:\", checkpoints.rows[0]?.count);\n\nawait client.end();\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson23: ts(LESSON23),
  lesson24: ts(LESSON24),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (solutions branch); probe outputs are from src/probe/p21/ (code not in the repo).
// Lesson 24 is trimmed: the first round's line is removed and the notice on the slide says so.
export const outputs: Record<string, Block> = {
  lesson23: text("AI: ยินดีที่ได้รู้จักครับนนท์ ผมจำชื่อนี้ไว้แล้วครับ! มีอะไรให้ช่วยไหมครับ?\n(agent ไม่รู้ว่ามี Postgres — checkpointer เก็บ state ให้เบื้องหลัง)\nบันทึกลง Postgres แล้ว (thread: pg-demo-1)"),
  lesson24: text("รอบที่ 2 (saver ใหม่): คุณชื่อนนท์ครับ\n\nDB check:\n- checkpoints: 6"),
  probeA: text("name: error\ncode: 42P01\nmessage: relation \"p21_no_setup.checkpoints\" does not exist"),
  probeB: text("AI: ได้เลยค่ะ คุณนนท์ จำชื่อนี้ไว้แล้วนะ\nบันทึกลง Postgres แล้ว — แต่ยังไม่ได้เรียก end()\ntimeout: ยังรันอยู่หลัง 8 วินาที (โปรเซสไม่จบเอง)"),
  probeC: text("ปิด saver แล้ว\nname: Error\nmessage: Cannot use a pool after calling end on the pool"),
  probeE: text("name: TypeError\nmessage: this.pool.connect is not a function"),
  probeG: text("process save: ได้ครับนนท์ ฉันจะจำชื่อนี้ไว้ในบทสนทนานี้ครับ\nprocess ask: คุณชื่อนนท์ครับ"),
};
