import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 77,
  "slug": "http-api",
  "title": "HTTP API: เปิดร้านแชตของเราเอง",
  "language": "th",
  "slideCount": 48
};

export const topics: Topics = {
  topics: [
    {
      id: "store",
      section: "เปิดร้าน HTTP API",
      title: "เปิดร้าน HTTP API",
      components: ["app + listen", "route", "req.body", "res + status"],
    },
    {
      id: "sse",
      section: "ส่งคำตอบแบบ SSE",
      title: "ส่งคำตอบแบบ SSE",
      components: ["headers", "frame", "loop", "DONE + end"],
    },
    {
      id: "door",
      section: "ด่านหน้าประตู: ใครเข้าได้",
      title: "ด่านหน้าประตู: ใครเข้าได้",
      components: ["body limit", "กุญแจ (token)", "rate limit", "next"],
    },
    {
      id: "cut",
      section: "ตัดสายเมื่อไม่มีใครรอ",
      title: "ตัดสายเมื่อไม่มีใครรอ",
      components: ["AbortController", "timeout", "client close", "error frame + finally"],
    },
  ],
};

// src/lessons/13-production-ops/83-http-api.ts on the solutions branch, as it is (160 lines).
const LESSON = "import express from \"express\";\nimport type { AddressInfo } from \"node:net\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 83: HTTP API + SSE (Express) — production hardening\n *\n * เพิ่มจากเวอร์ชันพื้นฐาน:\n * - Bearer\u0020token auth\n * - rate limit แบบ in-memory (ต่อ IP)\n * - request timeout + abort\n * - abort เมื่อ client ตัดการเชื่อมต่อ\n * - body size limit\n *\n * หมายเหตุ: rate limit ใน memory เหมาะกับ single instance\n * production ควรใช้ Redis/upstash และ auth ที่แข็งแรงกว่านี้\n */\n\nconst DEMO_API_TOKEN = process.env.DEMO_API_TOKEN ?? \"dev-token\";\nconst MAX_REQUESTS_PER_WINDOW = 1; // ตั้งต่ำเพื่อ demo\nconst WINDOW_MS = 60_000;\nconst REQUEST_TIMEOUT_MS = 30_000;\n\nconst app = express();\napp.disable(\"x-powered-by\");\napp.use(express.json({ limit: \"16kb\" }));\n\n// ---------- auth ----------\napp.use((req, res, next) => {\n  if (req.path === \"/health\") return next();\n\n  const token = req.header(\"authorization\")?.replace(/^Bearer\\s+/i, \"\");\n\n  if (token !== DEMO_API_TOKEN) {\n    res.status(401).json({ error: \"unauthorized\" });\n    return;\n  }\n\n  next();\n});\n\n// ---------- rate limit ----------\nconst hits = new Map<string, { count: number; resetAt: number }>();\n\napp.use((req, res, next) => {\n  const key = req.ip ?? \"unknown\";\n  const now = Date.now();\n  const entry = hits.get(key);\n\n  if (!entry || now > entry.resetAt) {\n    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });\n    next();\n    return;\n  }\n\n  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {\n    res.status(429).json({ error: \"rate limit exceeded\" });\n    return;\n  }\n\n  entry.count += 1;\n  next();\n});\n\napp.get(\"/health\", (_req, res) => {\n  res.json({ ok: true });\n});\n\napp.post(\"/chat\", async (req, res) => {\n  const message = req.body?.message;\n\n  if (typeof message !== \"string\" || !message) {\n    res.status(400).json({ error: \"message is required\" });\n    return;\n  }\n\n  res.setHeader(\"Content-Type\", \"text/event-stream\");\n  res.setHeader(\"Cache-Control\", \"no-cache\");\n  res.setHeader(\"Connection\", \"keep-alive\");\n  res.flushHeaders();\n\n  const controller = new AbortController();\n  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);\n\n  res.on(\"close\", () => {\n    if (!res.writableEnded) controller.abort();\n  });\n\n  try {\n    for await (const chunk of await llm.stream(message, {\n      signal: controller.signal,\n    })) {\n      if (chunk.text) {\n        res.write(`data: ${JSON.stringify({ text: chunk.text })}\\n\\n`);\n      }\n    }\n\n    res.write(\"data: [DONE]\\n\\n\");\n  } catch (error) {\n    const aborted = controller.signal.aborted;\n    console.error(\"generation failed:\", error);\n    res.write(\n      `data: ${JSON.stringify({\n        error: aborted ? \"request aborted or timed out\" : \"generation failed\",\n      })}\\n\\n`,\n    );\n  } finally {\n    clearTimeout(timeout);\n    res.end();\n  }\n});\n\nconst server = app.listen(0, async () => {\n  const { port } = server.address() as AddressInfo;\n  const baseUrl = `http://127.0.0.1:${port}`;\n\n  console.log(\"server listening on\", port);\n\n  // 1) ไม่มี token → 401\n  const unauthorized = await fetch(`${baseUrl}/chat`, {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ message: \"hello\" }),\n  });\n  console.log(\"1) unauthorized:\", unauthorized.status);\n\n  // 2) มี token → stream ปกติ\n  console.log(\"2) authorized stream:\");\n  const authorized = await fetch(`${baseUrl}/chat`, {\n    method: \"POST\",\n    headers: {\n      \"Content-Type\": \"application/json\",\n      Authorization: `Bearer ${DEMO_API_TOKEN}`,\n    },\n    body: JSON.stringify({ message: \"เล่าเรื่องตลกสั้น ๆ 1 เรื่อง\" }),\n  });\n\n  const reader = authorized.body!.getReader();\n  const decoder = new TextDecoder();\n\n  while (true) {\n    const { done, value } = await reader.read();\n    if (done) break;\n    process.stdout.write(decoder.decode(value, { stream: true }));\n  }\n\n  // 3) เรียกซ้ำทันที → 429\n  const limited = await fetch(`${baseUrl}/chat`, {\n    method: \"POST\",\n    headers: {\n      \"Content-Type\": \"application/json\",\n      Authorization: `Bearer ${DEMO_API_TOKEN}`,\n    },\n    body: JSON.stringify({ message: \"hello again\" }),\n  });\n  console.log(\"\\n3) rate limited:\", limited.status);\n\n  server.close();\n  console.log(\"server closed\");\n});\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = { lesson: ts(LESSON), listen: ts(LESSON) };

const text = (value: string): Block => ({ lang: 'text', info: 'text', text: value });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): lesson 83 and four scripts written for this Part.
// Outputs are cut with "…" where the slide does not need the rest.
export const outputs: Record<string, Block> = {
  listen: text("server listening on 64393"),
  stream: text("data: {\"text\":\"วันหนึ่ง\"}\n\ndata: {\"text\":\"ผมไปซื้อกาแ\"}\n\ndata: {\"text\":\"ฟ เห\"}\n\n…\n\ndata: [DONE]"),
  statuses: text("1) unauthorized: 401\n2) authorized stream:\ndata: {\"text\":\"วันหนึ่ง\"}\n\n…\n\n3) rate limited: 429\nserver closed"),
  frames: text("good: events=4 parsed=3 errors=0\nbad: events=1 parsed=0 errors=1\n  JSON.parse: Unexpected non-whitespace character after JSON at position 17 (line 2 column 1)"),
  finally: text("client: after [DONE] -> still open (waited 700 ms)\nserver: closed at 940 ms — process still held by the timer\nprocess exited 3020 ms after start"),
  gone: text("no close handler: client read 3 chunks then left\n  produced after client left: 20/20\n\nwith close handler: client read 3 chunks then left\n  produced after client left: 3/20"),
  auth: text("without return: status=401 body={\"error\":\"unauthorized\"}\n  kitchen called: 1 time(s)\n  handler error: Cannot set headers after they are sent to the client\n\nwith return: status=401 body={\"error\":\"unauthorized\"}\n  kitchen called: 0 time(s)"),
};
