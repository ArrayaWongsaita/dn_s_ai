// Written by part-slides from the `## Stages` of course.md whenever scaffold.py runs: do not edit it by hand.
export type Stage = { title: string; from: number; to: number };
export const stages: Stage[] = [
  { title: "พื้นฐานก่อนเริ่ม", from: 0, to: 0 },
  { title: "01 เรียก API พื้นฐาน (01-api-basics)", from: 1, to: 7 },
  { title: "02 LangChain พื้นฐาน (02-langchain-basics)", from: 8, to: 14 },
  { title: "03 Agent (03-agents)", from: 15, to: 18 },
  { title: "04 ความจำของ Agent (04-memory)", from: 19, to: 23 },
  { title: "05 Middleware (05-middleware)", from: 24, to: 27 },
  { title: "06 โปรเจกต์จดรายจ่าย (06-expense-cli)", from: 28, to: 33 },
  { title: "07 LangGraph (07-langgraph)", from: 34, to: 48 },
  { title: "08 LangGraph ขั้นสูง (08-advanced)", from: 49, to: 52 },
  { title: "09 Embedding และ RAG (09-embeddings-rag)", from: 53, to: 61 },
  { title: "10 Context engineering (10-context-engineering)", from: 62, to: 65 },
  { title: "11 ประเมินผลและความปลอดภัย (11-evaluation-safety)", from: 66, to: 69 },
  { title: "12 RAG ขั้นสูง (12-rag-advanced)", from: 70, to: 74 },
  { title: "13 ใช้งานจริง (13-production-ops)", from: 75, to: 77 },
  { title: "14 Agent ขั้นสูง (14-agent-advanced)", from: 78, to: 82 },
  { title: "15 ดูแล RAG (15-rag-ops)", from: 83, to: 83 },
  { title: "16 Deep Agents (16-deep-agents)", from: 84, to: 85 },
];
