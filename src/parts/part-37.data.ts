import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 37,
  "slug": "langgraph-conditional",
  "title": "ทางแยกในกราฟ: conditional edge",
  "language": "th",
  "slideCount": 28
};

export const topics: Topics = { topics: [
    { id: 'fork', section: 'ทางแยกในกราฟ', title: 'ทางแยกในกราฟ', components: ['ทางแยก', 'แฟ้มออเดอร์', 'สถานี'] },
    { id: 'router', section: 'router: ฟังก์ชันที่ตอบว่าทางไหน', title: 'router: ฟังก์ชันที่ตอบว่าทางไหน', components: ['source', 'router'] },
    { id: 'pathmap', section: 'pathMap: ชื่อทางกับชื่อสถานี', title: 'pathMap: ชื่อทางกับชื่อสถานี', components: ['pathMap', 'ชื่อทาง', 'ชื่อสถานี'] },
  ] };

// src/lessons/07-langgraph/41-langgraph-conditional.ts on the solutions branch, as it is.
const LESSON = "import { END, START, StateGraph, StateSchema } from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 41: Conditional edges\n *\n * หลัง node หนึ่ง ๆ เราอาจต้องเลือกเส้นทางตาม state\n * addConditionalEdges(source, router, pathMap)\n * - source อาจเป็น START ได้ (เลือกเส้นทางตั้งแต่ต้น)\n * - router(state) คืนชื่อ path\n * - pathMap แปลง path → ชื่อ node จริง\n */\n\nconst State = new StateSchema({\n  value: z.number(),\n  label: z.string().default(\"\"),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"big\", () => ({ label: \"มากกว่า 10\" }))\n  .addNode(\"small\", () => ({ label: \"ไม่เกิน 10\" }))\n  .addConditionalEdges(\n    START,\n    (state) => (state.value > 10 ? \"big\" : \"small\"),\n    { big: \"big\", small: \"small\" },\n  )\n  .addEdge(\"big\", END)\n  .addEdge(\"small\", END)\n  .compile();\n\nconsole.log(await graph.invoke({ value: 5, label: \"\" }));\nconsole.log(await graph.invoke({ value: 20, label: \"\" }));";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  run: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p37 (three small programs, kept out of the repo). Trimmed with "…".
export const outputs: Record<string, Block> = {
  run: text("{ value: 5, label: 'ไม่เกิน 10' }\n{ value: 20, label: 'มากกว่า 10' }"),
  silent: text("{ value: 5, label: 'ไม่เกิน 10' }\n{ value: 20, label: '' }"),
  branch: text("Error: Branch condition returned unknown or null destination\n\n…"),
  unreachable: text("UnreachableNodeError: Node `large` is not reachable.\n\n…"),
};
