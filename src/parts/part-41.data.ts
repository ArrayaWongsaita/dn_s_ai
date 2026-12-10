import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  course: 'llm-api',
  part: 41,
  slug: 'langgraph-persistence',
  title: 'กราฟที่เราประกอบเองจำ state',
  language: 'th',
  slideCount: 21,
};

export const topics: Topics = {
  topics: [
    {
      id: 'mem',
      section: 'ให้กราฟจำ state',
      title: 'ให้กราฟจำ state: checkpointer + thread_id',
      tagline: 'ติดลิ้นชักตอน compile แล้วเปิดช่องด้วย thread_id',
      components: ['checkpointer', 'MemorySaver', 'thread_id'],
    },
    {
      id: 'read',
      section: 'เปิดดูลิ้นชักของกราฟ',
      title: 'เปิดดูลิ้นชักของกราฟ',
      tagline: 'อ่าน state ล่าสุดและทุกสำเนาที่เก็บไว้',
      components: ['getState', 'getStateHistory'],
    },
  ],
};

// src/lessons/07-langgraph/45-langgraph-persistence.ts on the solutions branch, as it is.
const LESSON = "import { END, MemorySaver, START, StateGraph, StateSchema } from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 45: Graph persistence\n *\n * compile({ checkpointer }) + thread_id = graph จำ state ได้\n * ต่างจาก agent ตรงที่เราคุม graph เองทั้งหมด\n *\n * getState()        → snapshot ล่าสุด\n * getStateHistory() → checkpoint ทั้งหมด\n */\n\nconst State = new StateSchema({\n  count: z.number().default(0),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"tick\", (state) => ({ count: state.count + 1 }))\n  .addEdge(START, \"tick\")\n  .addEdge(\"tick\", END)\n  .compile({ checkpointer: new MemorySaver() });\n\nconst config = { configurable: { thread_id: \"graph-memory-1\" } };\n\nawait graph.invoke({ count: 0 }, config);\nawait graph.invoke({}, config); // ใช้ state ที่บันทึกไว้\n\nconst state = await graph.getState(config);\nconsole.log(\"state:\", state.values);\n\nconsole.log(\"\\nhistory:\");\nfor await (const snapshot of graph.getStateHistory(config)) {\n  console.log(\"- step:\", snapshot.metadata?.step, \"|\", snapshot.values);\n}\n";

const tsListing = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: tsListing(LESSON),
  // Same lesson file, for the two Example slides whose output blocks are named run and history.
  run: tsListing(LESSON),
  history: tsListing(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 45 and the test scripts. Trimmed with "…".
export const outputs: Record<string, Block> = {
  run: text('state: { count: 2 }'),
  forgotRun: text(
    'first: { count: 1 }\nsecond: { count: 1 }\nsame thread_id, no error: true',
  ),
  snapshot: text('values: { count: 1 }\nnext: []\nstep: 1'),
  history: text(
    '- step: 4 | { count: 2 }\n- step: 3 | { count: 1 }\n- step: 2 | { count: 1 }\n- step: 1 | { count: 1 }\n- step: 0 | { count: 0 }\n- step: -1 | { count: 0 }',
  ),
};
