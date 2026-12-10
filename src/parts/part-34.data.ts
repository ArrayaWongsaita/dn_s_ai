import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 34,
  "slug": "langgraph-basic",
  "title": "สร้างกราฟแรกด้วย LangGraph",
  "language": "th",
  "slideCount": 26
};

export const topics: Topics = {
  topics: [
    { id: 'graph', section: 'กราฟ: state + node + edge', title: 'กราฟ: state + node + edge', components: ['state', 'node', 'edge', 'StateSchema'] },
    { id: 'build', section: 'ประกอบกราฟ: StateGraph → compile', title: 'ประกอบกราฟ: StateGraph → compile', components: ['StateGraph', 'addNode', 'addEdge', 'compile'] },
    { id: 'run', section: 'รันกราฟ: invoke', title: 'รันกราฟ: invoke', components: ['invoke', 'state สุดท้าย'] },
  ],
};

// src/lessons/07-langgraph/38-langgraph-basic.ts on the solutions branch, as it is.
const LESSON = "import { END, START, StateGraph, StateSchema } from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 38: LangGraph พื้นฐาน\n *\n * Graph = state + nodes + edges\n * - State: ข้อมูลที่แชร์กันทั้ง graph\n * - Node: ฟังก์ชันที่อ่าน state แล้วคืน partial update\n * - Edge: กำหนดว่า node ถัดไปคืออะไร\n */\n\nconst State = new StateSchema({\n  input: z.string(),\n  output: z.string(),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"upper\", (state) => ({\n    output: state.input.toUpperCase(),\n  }))\n  .addEdge(START, \"upper\")\n  .addEdge(\"upper\", END)\n  .compile();\n\nconst result = await graph.invoke({ input: \"hello langgraph\" });\n\nconsole.log(result);\n\n// graph ที่ compile แล้วเป็น Runnable → ใช้ invoke/stream/batch ได้";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  run: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson and src/probe/p34. Trimmed with "…".
export const outputs: Record<string, Block> = {
  run: text("{ input: 'hello langgraph', output: 'HELLO LANGGRAPH' }"),
  errNoCompile: text("TypeError: graph.invoke is not a function\n\n… stack …"),
  errReturnString: text("InvalidUpdateError: Expected node \"upper\" to return an object or an array containing at least one Command object, received string\n\n… stack …"),
  errWrongKey: text("{ input: 'hello langgraph' }\noutput = undefined"),
};
