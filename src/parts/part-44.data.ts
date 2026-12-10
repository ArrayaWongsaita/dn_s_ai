import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  course: 'llm-api',
  part: 44,
  slug: 'langgraph-interrupt',
  title: 'หยุดกราฟกลางทางด้วย interrupt()',
  language: 'th',
  slideCount: 25,
};

export const topics: Topics = {
  topics: [
    {
      id: 'pause',
      section: 'interrupt(): หยุดแล้วถาม',
      title: 'interrupt(): หยุดแล้วถาม',
      components: ['interrupt(payload)', '__interrupt__', 'checkpointer + thread_id'],
    },
    {
      id: 'resume',
      section: 'resume: ส่งคำตอบกลับเข้าสถานีเดิม',
      title: 'resume: ส่งคำตอบกลับเข้าสถานีเดิม',
      components: ['Command({ resume })', 'thread_id เดิม', 'สถานีเริ่มใหม่'],
    },
  ],
};

// src/lessons/07-langgraph/49-langgraph-interrupt-basic.ts on the solutions branch, as it is.
const LESSON = "import {\n  Command,\n  END,\n  MemorySaver,\n  START,\n  StateGraph,\n  StateSchema,\n  interrupt,\n} from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 49: interrupt() พื้นฐาน\n *\n * interrupt() หยุด graph ตรงจุดนั้น แล้วคืนค่าให้ caller\n * เมื่อพร้อม continue ให้ invoke ด้วย new Command({ resume })\n *\n * ต้องมี checkpointer + thread_id เพื่อจำจุดที่หยุด\n */\n\nconst State = new StateSchema({\n  approved: z.boolean().default(false),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"approval\", (state) => {\n    const answer = interrupt({\n      question: \"อนุมัติให้ดำเนินการต่อไหม?\",\n      current: state.approved,\n    });\n\n    return { approved: Boolean(answer) };\n  })\n  .addEdge(START, \"approval\")\n  .addEdge(\"approval\", END)\n  .compile({ checkpointer: new MemorySaver() });\n\nconst config = { configurable: { thread_id: \"interrupt-demo-1\" } };\n\n// ---------- รอบที่ 1: หยุดรอ ----------\nconst paused = await graph.invoke({ approved: false }, config);\nconst interrupts = (paused as { __interrupt__?: unknown }).__interrupt__;\n\nconsole.log(\"interrupt:\");\nconsole.dir(interrupts, { depth: null });\n\n// ---------- รอบที่ 2: resume ด้วย true ----------\nconst resumed = await graph.invoke(\n  new Command({ resume: true }),\n  config,\n);\n\nconsole.log(\"\\nresumed:\", resumed);\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  // The two Example slides show different excerpts of the same lesson file.
  paused: ts(LESSON),
  resumed: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 49, and probes c-before-reruns / d-try-catch / e-plain-input in src/probe/p44/.
export const outputs: Record<string, Block> = {
  paused: text("interrupt:\n[\n  { id: '42a88e0f…', value: { question: 'อนุมัติให้…', current: false } }\n]"),
  resumed: text("resumed: { approved: true }"),
  tryCatch: text("caught: GraphInterrupt\nresult: { approved: false }\nhas __interrupt__: false"),
  plainInput: text("paused id: 12ed5176\nplain invoke({}) id: b0f0d347\nsame question again: true"),
  replay: text("[node] start #1 (code before interrupt)\npaused: __interrupt__ count = 1\n[node] start #2 (code before interrupt)\n[node] continue #2 with answer = true\nresumed: { approved: true }\nnode started 2 times"),
};
