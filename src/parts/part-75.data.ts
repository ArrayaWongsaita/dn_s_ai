import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 75,
  "slug": "observability",
  "title": "observability: จดทุกการเรียกให้ย้อนดูได้",
  "language": "th",
  "slideCount": 33
};

export const topics: Topics = {
  topics: [
    {
      id: 'log',
      section: 'log: หนึ่งรายการต่อหนึ่งการเรียก',
      title: 'log: หนึ่งรายการต่อหนึ่งการเรียก',
      components: ['trace_id', 'timestamp + event', 'model + latency_ms', 'tokens', 'prompt_preview'],
    },
    {
      id: 'measure',
      section: 'วัดเวลาและโทเคน',
      title: 'วัดเวลาและโทเคน',
      components: ['performance.now()', 'usage_metadata'],
    },
    {
      id: 'metrics',
      section: 'metrics: บวกทุกครั้งเป็นตัวเลขชุดเดียว',
      title: 'metrics: บวกทุกครั้งเป็นตัวเลขชุดเดียว',
      components: ['ตัวนับ 4 ตัว', 'avg_latency_ms'],
    },
  ],
};

// src/lessons/13-production-ops/81-observability.ts on the solutions branch, as it is (75 lines).
const LESSON = "import { randomUUID } from \"node:crypto\";\nimport { HumanMessage } from \"@langchain/core/messages\";\nimport { llm } from \"../../configs/langchain.config.js\";\nimport { env } from \"../../configs/env.config.js\";\n\n/**\n * Lesson 81: Observability — structured logs + metrics\n *\n * production ต้องรู้ว่าแต่ละ call ใช้เวลา/โทเคนเท่าไร\n * เริ่มจาก structured log + trace id แล้วสรุปเป็น metrics\n */\n\nconst traceId = randomUUID();\n\nconst metrics = {\n  calls: 0,\n  inputTokens: 0,\n  outputTokens: 0,\n  totalLatencyMs: 0,\n};\n\nasync function loggedInvoke(message: string) {\n  const startedAt = performance.now();\n  const response = await llm.invoke([new HumanMessage(message)]);\n  const latencyMs = Math.round(performance.now() - startedAt);\n  const usage = response.usage_metadata;\n\n  metrics.calls += 1;\n  metrics.inputTokens += usage?.input_tokens ?? 0;\n  metrics.outputTokens += usage?.output_tokens ?? 0;\n  metrics.totalLatencyMs += latencyMs;\n\n  console.log(\n    JSON.stringify(\n      {\n        trace_id: traceId,\n        timestamp: new Date().toISOString(),\n        event: \"llm_call\",\n        model: env.LLM_MODEL,\n        latency_ms: latencyMs,\n        input_tokens: usage?.input_tokens ?? null,\n        output_tokens: usage?.output_tokens ?? null,\n        total_tokens: usage?.total_tokens ?? null,\n        prompt_preview: message.slice(0, 60),\n      },\n      null,\n      2,\n    ),\n  );\n\n  return response;\n}\n\nconst first = await loggedInvoke(\"อธิบาย observability สั้น ๆ\");\nconst second = await loggedInvoke(\"อธิบาย metrics สั้น ๆ\");\n\nconsole.log(\"\\nAI 1:\", first.text);\nconsole.log(\"AI 2:\", second.text);\n\nconsole.log(\n  \"\\nmetrics:\",\n  JSON.stringify(\n    {\n      trace_id: traceId,\n      calls: metrics.calls,\n      input_tokens: metrics.inputTokens,\n      output_tokens: metrics.outputTokens,\n      avg_latency_ms: Math.round(metrics.totalLatencyMs / metrics.calls),\n    },\n    null,\n    2,\n  ),\n);\n\n// production: ส่ง log ไป tracing provider (LangSmith/OTel) หรือคำนวณ cost\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

// `timer` and `read` are the same file shown from two lines of it, each with its own run.
export const listings: Record<string, Listing> = { lesson: ts(LESSON), timer: ts(LESSON), read: ts(LESSON) };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): the lesson's two log lines and its metrics block,
// and two scripts written for this Part (a-text-log, b-trace-id: not in the repo).
// Outputs are cut with "…" where the slide does not need the rest.
export const outputs: Record<string, Block> = {
  logLine: text("{\n  \"trace_id\": \"f704dd69-5749-4bd1-91d7-8d400f6a71e5\",\n  \"timestamp\": \"2026-12-04T12:10:23.805Z\",\n  \"event\": \"llm_call\",\n  \"model\": \"opencode-go/deepseek-v4.1-flash\",\n  \"latency_ms\": 6408,\n  \"input_tokens\": 38,\n  \"output_tokens\": 227,\n  \"total_tokens\": 265,\n  \"prompt_preview\": \"อธิบาย observability สั้น ๆ\"\n}"),
  timer: text("{\n  \"latency_ms\": 6408,\n  …\n}"),
  read: text("{\n  \"input_tokens\": 38,\n  \"output_tokens\": 227,\n  \"total_tokens\": 265,\n  …\n}"),
  metrics: text("metrics: {\n  \"trace_id\": \"f704dd69-5749-4bd1-91d7-8d400f6a71e5\",\n  \"calls\": 2,\n  \"input_tokens\": 75,\n  \"output_tokens\": 644,\n  \"avg_latency_ms\": 7055\n}"),
  sentence: text("ข้อความ:\n  เรียก llm ใช้เวลา 3993 ms ใช้ 142 tokens\n  …\nข้อความอีกสำนวน (แก้คำภายหลัง):\n  LLM call 3993ms (142 tokens)\n  …\nรวม token ด้วย regex แบบเดิม:\n  142, 127 ← บรรทัดเก่า\n  NaN, NaN ← บรรทัดที่แก้คำ\nรวม token ด้วย JSON.parse:\n  142, 127"),
  sharedIds: text("แบบที่ 1: traceId ตั้งครั้งเดียวนอกฟังก์ชัน\n  คำขอที่ 1 → 5bddf169-83f5-4e25-97f0-4d3eae0dd703  (4405 ms, 147 tokens)\n  คำขอที่ 2 → 5bddf169-83f5-4e25-97f0-4d3eae0dd703  (2742 ms, 137 tokens)\n\nแบบที่ 2: traceId สร้างใหม่ทุกคำขอ\n  คำขอที่ 1 → 8a7b9baf-b697-42c1-8d14-26bdf6af4b2c  (2913 ms, 117 tokens)\n  คำขอที่ 2 → fde53d65-4e0c-440f-b75e-c34ff0f307c1  (2627 ms, 135 tokens)"),
};
