import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 36,
  "slug": "langgraph-reducers",
  "title": "รวมค่าด้วย reducer",
  "language": "th",
  "slideCount": 30
};

export const topics: Topics = {
  topics: [
    { id: 'reducer', section: 'reducer: กฎการรวมค่า', title: 'reducer: กฎการรวมค่า', components: ['value schema', 'inputSchema', 'reducer', 'default'] },
    { id: 'messages', section: 'MessagesValue: reducer ของ messages', title: 'MessagesValue: reducer ของ messages', components: ['append', 'update by id', 'shorthand'] },
  ],
};

// src/lessons/07-langgraph/40-langgraph-reducers.ts on the solutions branch, as it is.
const LESSON = "import {\n  END,\n  MessagesValue,\n  ReducedValue,\n  START,\n  StateGraph,\n  StateSchema,\n} from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 40: Reducers\n *\n * ปกติ state key ใช้ last-write-wins\n * ถ้าต้องการ \"สะสม\" ค่า ต้องประกาศ reducer\n *\n * - MessagesValue  → reducer สำหรับ message list (append/update by id)\n * - ReducedValue   → reducer ที่เรากำหนดเอง\n */\n\nconst State = new StateSchema({\n  messages: MessagesValue,\n  tags: new ReducedValue(z.array(z.string()).default(() => []), {\n    inputSchema: z.string(),\n    reducer: (left, right) => left.concat(right),\n  }),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"first\", () => ({\n    tags: \"first\",\n    messages: [{ role: \"ai\" as const, content: \"จาก first\" }],\n  }))\n  .addNode(\"second\", () => ({\n    tags: \"second\",\n    messages: [{ role: \"ai\" as const, content: \"จาก second\" }],\n  }))\n  .addEdge(START, \"first\")\n  .addEdge(\"first\", \"second\")\n  .addEdge(\"second\", END)\n  .compile();\n\nconst result = await graph.invoke({\n  messages: [{ role: \"user\", content: \"hello\" }],\n});\n\nconsole.log(\"tags:\", result.tags);\nconsole.log(\"messages:\", result.messages.length);\n\n// ถ้าใช้ z.string() ธรรมดา tags จะเหลือแค่ \"second\"\n// reducer ทำให้ได้ [\"first\", \"second\"]";

const tsListing = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: tsListing(LESSON),
  // Same lesson code for the Example slide, whose output block is named tags.
  tags: tsListing(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 40 and src/probe/p36. Trimmed with "…".
export const outputs: Record<string, Block> = {
  tags: text("tags: [ 'first', 'second' ]"),
  messages: text("messages: 3"),
  errInput: text('Error: Validation failed for field "tags": [{"expected":"string","code":"invalid_type","path":[],"message":"Invalid input: expected string, received array"}]\n…'),
  byId: text("length: 1\ncontent: แก้ข้อความเดิม"),
  plainMessages: text("messages: 1\n[ { role: 'ai', content: 'จาก second' } ]"),
};
