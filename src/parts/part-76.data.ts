import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 76,
  "slug": "checkpoint-pruning",
  "title": "checkpoint pruning: เก็บกวาดใบเก่าในลิ้นชัก",
  "language": "th",
  "slideCount": 28
};

export const topics: Topics = {
  topics: [
    { id: 'grow', section: 'ทำไมต้องเก็บกวาด', title: 'ทำไมต้องเก็บกวาด', components: ['checkpoints', 'checkpoint_blobs', 'checkpoint_writes', 'ใบเก่า'] },
    { id: 'keep', section: 'prune keep_latest: เก็บใบล่าสุด', title: 'prune keep_latest: เก็บใบล่าสุด', components: ['threadId', 'strategy', 'namespace'] },
    { id: 'delete', section: 'prune delete + งานประจำ', title: 'prune delete + งานประจำ', components: ['delete', 'deleteThread', 'รายชื่อ thread', 'cron'] },
  ],
};

// src/lessons/13-production-ops/82-checkpoint-pruning.ts on the solutions branch, as it is.
const LESSON = "import { END, START, StateGraph, StateSchema } from \"@langchain/langgraph\";\nimport { PostgresSaver } from \"@langchain/langgraph-checkpoint-postgres\";\nimport pg from \"pg\";\nimport * as z from \"zod\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 82: Checkpoint pruning\n *\n * เมื่อใช้ PostgresSaver นาน ๆ ตาราง checkpoints จะโตเรื่อย ๆ\n * ควรมี retention policy / prune เป็นระยะ\n *\n * prune([threadId], { strategy: \"keep_latest\" })\n * = เก็บ checkpoint ล่าสุดของแต่ละ namespace ใน thread ไว้ ลบที่เก่ากว่า\n * prune([threadId], { strategy: \"delete\" })\n * = ลบทั้ง thread\n *\n * ข้อควรระวัง: ลบ checkpoint เก่าแล้วจะ time travel (lesson 48) กลับไปจุดนั้นไม่ได้\n */\n\nconst connectionString = env.LANGGRAPH_DATABASE_URL;\n\nconst threadId = \"prune-demo-1\";\nconst config = { configurable: { thread_id: threadId } };\n\nconst State = new StateSchema({\n  count: z.number().default(0),\n});\n\nconst saver = PostgresSaver.fromConnString(connectionString);\nawait saver.setup();\nawait saver.deleteThread(threadId); // เริ่ม demo ใหม่ทุกครั้ง\n\nconst graph = new StateGraph(State)\n  .addNode(\"tick\", (state) => ({ count: state.count + 1 }))\n  .addEdge(START, \"tick\")\n  .addEdge(\"tick\", END)\n  .compile({ checkpointer: saver });\n\nawait graph.invoke({ count: 0 }, config);\nawait graph.invoke({}, config);\nawait graph.invoke({}, config);\n\nconst client = new pg.Client({ connectionString });\nawait client.connect();\n\nconst countCheckpoints = async () => {\n  const result = await client.query(\n    \"SELECT count(*)::int AS count FROM checkpoints WHERE thread_id = $1\",\n    [threadId],\n  );\n\n  return result.rows[0]?.count as number;\n};\n\nconsole.log(\"checkpoints ก่อน prune:\", await countCheckpoints());\n\nawait saver.prune([threadId], { strategy: \"keep_latest\" });\n\nconsole.log(\"checkpoints หลัง prune:\", await countCheckpoints());\n\nconst state = await graph.getState(config);\nconsole.log(\"state ล่าสุดยังอยู่:\", state.values);\n\n// ทำงานต่อจาก checkpoint ล่าสุดได้ตามปกติ\nconst next = await graph.invoke({}, config);\nconsole.log(\"invoke ต่อหลัง prune:\", next);\n\n// ---------- ลบทั้ง thread ----------\nawait saver.prune([threadId], { strategy: \"delete\" });\nconsole.log(\"\\nหลัง prune แบบ delete:\", await countCheckpoints(), \"checkpoints\");\n\nawait client.end();\nawait saver.end();\n";
const lines = (from: number, to: number) => LESSON.split('\n').slice(from - 1, to).join('\n');

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  prune: ts(lines(56, 60)),
  pruneLine: ts(lines(58, 58)),
  pruneFull: ts(LESSON),
  deleteLine: ts(lines(70, 70)),
  deleteFull: ts(lines(69, 74)),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson on the solutions branch, and the Part's own
// experiment scripts (not in the lesson repo). Long results are cut where "…" stands.
export const outputs: Record<string, Block> = {
  counts: text("ก่อน prune: { checkpoints: 9, blobs: 16, writes: 7 }"),
  prune: text("checkpoints ก่อน prune: 9\ncheckpoints หลัง prune: 1"),
  pruneLine: text("error: threadIds must be an array of thread IDs, not a string"),
  pruneFull: text("checkpoints ก่อน prune: 9\ncheckpoints หลัง prune: 1\nstate ล่าสุดยังอยู่: { count: 3 }\ninvoke ต่อหลัง prune: { count: 4 }"),
  history: text("ก่อน prune: { checkpoints: 9, blobs: 16, writes: 7 }\nประวัติ: 9 ใบ | count เรียงใหม่→เก่า: 3, 2, 2, 2, 1, 1, 1, 0, 0\nหลัง prune: { checkpoints: 1, blobs: 3, writes: 0 }\nประวัติ: 1 ใบ | count: 3\ngetState ที่ใบเก่า: {}\ninvoke(null, ใบเก่า) error: Received no input writes for \"__start__\""),
  deleteLine: text("หลัง prune แบบ delete: 0 checkpoints"),
  deleteFull: text("หลัง prune แบบ delete: 0 checkpoints"),
  manualSql: text("หลัง DELETE FROM checkpoints: { checkpoints: 0, blobs: 16, writes: 7, … }\ngetState ล่าสุด: {}\ninvoke ต่อ: { count: 1 }\nหลัง invoke: { checkpoints: 3, blobs: 21, writes: 9, … }"),
};
