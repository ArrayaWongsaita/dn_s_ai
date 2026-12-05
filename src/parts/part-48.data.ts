import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  course: 'llm-api',
  part: 48,
  slug: 'langgraph-stream-custom',
  title: 'สตรีมเองด้วย custom และ debug',
  language: 'th',
  slideCount: 36,
};

export const topics: Topics = {
  topics: [
    {
      id: 'custom',
      section: 'custom: สถานีส่งความคืบหน้าเอง',
      title: 'custom: สถานีส่งความคืบหน้าเอง',
      components: ['config.writer(data)', 'streamMode "custom"', 'chunk'],
    },
    {
      id: 'modes',
      section: 'หลายโหมดพร้อมกัน',
      title: 'หลายโหมดพร้อมกัน',
      components: ['array ของโหมด', '[mode, chunk]', 'ลำดับ custom → updates'],
    },
    {
      id: 'debug',
      section: 'debug: เห็นทุกเหตุการณ์ในกราฟ',
      title: 'debug: เห็นทุกเหตุการณ์ในกราฟ',
      components: ['task / task_result', 'step', 'payload'],
    },
  ],
};

// src/lessons/07-langgraph/54-langgraph-stream-custom.ts on the solutions branch, as it is.
const LESSON = "import { END, START, StateGraph, StateSchema } from \"@langchain/langgraph\";\nimport type { LangGraphRunnableConfig } from \"@langchain/langgraph\";\nimport * as z from \"zod\";\n\n/**\n * Lesson 54: Streaming — custom / debug\n *\n * custom = ส่งข้อมูลที่เรากำหนดเองจากใน node ผ่าน config.writer()\n * debug  = ข้อมูลละเอียดทุกอย่างของ graph (ใช้ตอน debug)\n *\n * streamMode รับ array ได้ เช่น [\"updates\", \"custom\"]\n */\n\nconst State = new StateSchema({\n  steps: z.array(z.string()).default(() => []),\n});\n\nconst graph = new StateGraph(State)\n  .addNode(\"step1\", (_state, config: LangGraphRunnableConfig) => {\n    config.writer?.({\n      progress: \"เริ่ม step1\",\n      percent: 33,\n    });\n\n    return { steps: [\"step1\"] };\n  })\n  .addNode(\"step2\", (_state, config: LangGraphRunnableConfig) => {\n    config.writer?.({\n      progress: \"เริ่ม step2\",\n      percent: 66,\n    });\n\n    return { steps: [\"step2\"] };\n  })\n  .addEdge(START, \"step1\")\n  .addEdge(\"step1\", \"step2\")\n  .addEdge(\"step2\", END)\n  .compile();\n\nconsole.log(\"--- custom ---\");\nfor await (const chunk of await graph.stream(\n  {},\n  { streamMode: \"custom\" },\n)) {\n  console.log(chunk);\n}\n\nconsole.log(\"\\n--- updates + custom ---\");\nfor await (const [mode, chunk] of await graph.stream(\n  {},\n  { streamMode: [\"updates\", \"custom\"] },\n)) {\n  console.log(mode, chunk);\n}\n\nconsole.log(\"\\n--- debug (นับ event) ---\");\nlet events = 0;\nfor await (const _chunk of await graph.stream({}, { streamMode: \"debug\" })) {\n  events += 1;\n}\nconsole.log(\"debug events:\", events);\n\n// โหมด \"tools\" มีไว้ดู lifecycle ของ tool (on_tool_start/end/error)\n// ใช้เมื่อ graph มีการเรียก tool\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  // The three Example slides show different excerpts and outputs of the same lesson file.
  customRun: ts(LESSON),
  multiRun: ts(LESSON),
  debugCount: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: lesson 54, and probes a–g in src/probe/p48/.
// Probe outputs are trimmed where marked with "…"; the notice on the slide says so.
export const outputs: Record<string, Block> = {
  customRun: text("--- custom ---\n{ progress: 'เริ่ม step1', percent: 33 }\n{ progress: 'เริ่ม step2', percent: 66 }"),
  multiRun: text("--- updates + custom ---\ncustom { progress: 'เริ่ม step1', percent: 33 }\nupdates { step1: { steps: [ 'step1' ] } }\ncustom { progress: 'เริ่ม step2', percent: 66 }\nupdates { step2: { steps: [ 'step2' ] } }"),
  debugCount: text("--- debug (นับ event) ---\ndebug events: 4"),
  noCustom: text("--- stream mode updates (no custom) ---\n{ step1: { steps: [ 'step1' ] } }\n{ step2: { steps: [ 'step2' ] } }\n…\nwritten progress lines: 0"),
  noWriter: text("custom chunks: 0\ngraph still ran, steps: [ 'step2' ]"),
  arrayOne: text("--- streamMode: \"custom\" ---\nchunk: { progress: 'เริ่ม step1', percent: 33 }\n\n--- streamMode: [\"custom\"] ---\nchunk: [ 'custom', { progress: 'เริ่ม step1', percent: 33 } ]"),
  debugEvents: text("task        step=1 name=step1 input={\"steps\":[]}\ntask_result step=1 name=step1 result={\"steps\":[\"step1\"]}\ntask        step=2 name=step2 input={\"steps\":[\"step1\"]}\ntask_result step=2 name=step2 result={\"steps\":[\"step2\"]}"),
};
