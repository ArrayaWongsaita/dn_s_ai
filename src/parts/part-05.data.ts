import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 5,
  "slug": "tool-result",
  "title": "รัน tool จริงแล้วส่งผลกลับ",
  "language": "th",
  "slideCount": 32
};

export const topics: Topics = {
  topics: [
    {
      id: 'run',
      section: 'รัน tool: โค้ดเราลงมือ',
      title: 'รัน tool: โค้ดเราลงมือ',
      components: ['เรียก get_weather(args)', 'ผลลัพธ์'],
    },
    {
      id: 'reply',
      section: 'role tool: ใบส่งของคืนครัว',
      title: 'role tool: ใบส่งของคืนครัว',
      components: ['assistant ที่ขอไว้', 'role "tool"', 'tool_call_id', 'content'],
    },
    {
      id: 'loop',
      section: 'loop: วนจนได้คำตอบ',
      title: 'loop: วนจนได้คำตอบ',
      components: ['for + MAX_ROUNDS', 'หยุดเมื่อไม่มี tool_calls', 'ต่อท้ายทีละ call'],
    },
  ],
};

// src/lessons/01-api-basics/05-tool-result.ts on the solutions branch, as it is.
const LESSON = "import { llmClient } from \"../../configs/axios.config.js\";\nimport { env } from \"../../configs/env.config.js\";\nimport { weatherArgsSchema, weatherTool } from \"../../tools/weather.tool.js\";\nimport { getWeather } from \"../../services/weather.service.js\";\n\n/**\n * Lesson 05: Tool result — รัน tool จริง แล้วส่งผลกลับให้โมเดล\n *\n * flow ทั้งหมด:\n *   user → assistant (tool_calls) → tool (ผลลัพธ์) → assistant (คำตอบสุดท้าย)\n *\n * สิ่งที่ต่างจาก lesson 04:\n * - 04 แค่ดูว่าโมเดล \"ขอเรียก\" tool อะไร\n * - 05 ลงมือเรียกฟังก์ชันจริง แล้วส่งผลกลับด้วย role \"tool\"\n *\n * กฎสำคัญ:\n * - assistant message ที่มี tool_calls ต้องเก็บลง history \"ทั้งก้อน\"\n * - tool message ต้องมี tool_call_id ตรงกับของ assistant\n * - content ของ tool message ต้องเป็น string (มักใช้ JSON.stringify)\n */\n\ntype ChatMessage = {\n  role: \"system\" | \"user\" | \"assistant\" | \"tool\";\n  content: string | null;\n  tool_calls?: unknown[];\n  tool_call_id?: string;\n};\n\nasync function chat(messages: ChatMessage[]) {\n  const response = await llmClient.post(\"/chat/completions\", {\n    model: env.LLM_MODEL,\n    messages,\n    tools: [weatherTool],\n    tool_choice: \"auto\",\n    temperature: 0,\n  });\n\n  return response.data.choices[0];\n}\n\nconst messages: ChatMessage[] = [\n  { role: \"system\", content: \"คุณเป็นผู้ช่วยที่ตอบสั้น ๆ และใช้ tool เมื่อจำเป็น\" },\n  { role: \"user\", content: \"วันนี้อากาศที่กรุงเทพฯ เป็นยังไง\" },\n];\n\nconst MAX_ROUNDS = 5; // กัน loop ไม่จบ ถ้าโมเดลเรียก tool ซ้ำไม่หยุด\n\nfor (let round = 1; round <= MAX_ROUNDS; round++) {\n  console.log(`\\n--- round ${round} ---`);\n\n  const choice = await chat(messages);\n  const message = choice.message;\n\n  // เก็บคำตอบของโมเดลลง history ทุกครั้ง (สำคัญ: ต้องเก็บ tool_calls มาด้วย)\n  messages.push(message);\n\n  // ถ้าโมเดลไม่ได้ขอเรียก tool แปลว่าจบแล้ว ได้คำตอบสุดท้าย\n  // เช็คจาก tool_calls โดยตรง เพราะ provider แบบ OpenAI-compatible บางเจ้า\n  // ส่ง finish_reason = \"stop\" มาทั้งที่มี tool_calls\n  if (!message.tool_calls?.length) {\n    console.log(\"คำตอบสุดท้าย:\", message.content);\n    break;\n  }\n\n  // โมเดลอาจขอเรียกหลาย tool พร้อมกันในรอบเดียว\n  for (const toolCall of message.tool_calls ?? []) {\n    const name = toolCall.function.name;\n\n    if (name !== \"get_weather\") {\n      messages.push({\n        role: \"tool\",\n        tool_call_id: toolCall.id,\n        content: JSON.stringify({ error: `ไม่รู้จัก tool: ${name}` }),\n      });\n      continue;\n    }\n\n    // arguments มาเป็น string ของ JSON → parse แล้ว validate ด้วย zod อีกชั้น\n    const args = weatherArgsSchema.parse(JSON.parse(toolCall.function.arguments));\n\n    // ลงมือรันฟังก์ชันจริง\n    const result = await getWeather(args);\n    console.log(`เรียก get_weather(${JSON.stringify(args)}) →`, result);\n\n    // ส่งผลลัพธ์กลับให้โมเดล โดยอ้าง tool_call_id เดียวกัน\n    messages.push({\n      role: \"tool\",\n      tool_call_id: toolCall.id,\n      content: JSON.stringify(result),\n    });\n  }\n}\n\nconsole.log(\"\\n--- history ที่ส่งไปรอบสุดท้าย ---\");\nfor (const m of messages) {\n  console.log(m.role, m.tool_call_id ?? \"\", m.content ?? \"(tool_calls)\");\n}\n";

const ts = (code: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  call: ts(LESSON),
  history: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-03 (deepseek-v4.1-flash). Long outputs are cut and marked with "…".
export const outputs: Record<string, Block> = {
  call: text("เรียก get_weather({\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}) → {\n  location: 'กรุงเทพฯ',\n  temperature: 33,\n  unit: 'celsius',\n  condition: 'มีเมฆบางส่วน'\n}"),
  rounds: text("--- round 1 ---\nเรียก get_weather({\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}) → { … }\n\n--- round 2 ---\nคำตอบสุดท้าย: วันนี้อากาศที่กรุงเทพฯ มีเมฆบางส่วน อุณหภูมิประมาณ 33°C ครับ"),
  history: text("system  คุณเป็นผู้ช่วยที่ตอบสั้น ๆ และใช้ tool เมื่อจำเป็น\nuser  วันนี้อากาศที่กรุงเทพฯ เป็นยังไง\nassistant  (tool_calls)\ntool call_83584cf858c84fb4bd5bcc0b {\"location\":\"กรุงเทพฯ\",\"temperature\":33,…}\nassistant  วันนี้อากาศที่กรุงเทพฯ มีเมฆบางส่วน อุณหภูมิประมาณ 33°C ครับ"),
  three: text("--- round 1 ---\nfinish_reason: tool_calls | tool_calls: 1\nเรียก get_weather: ภูเก็ต → {\"location\":\"ภูเก็ต\",\"error\":\"ไม่พบข้อมูลอากาศของเมืองนี้\"}\n--- round 2 ---\nfinish_reason: tool_calls | tool_calls: 1\nเรียก get_weather: Phuket → {\"location\":\"Phuket\",\"error\":\"ไม่พบข้อมูลอากาศของเมืองนี้\"}\n--- round 3 ---\nfinish_reason: stop | tool_calls: 0\nคำตอบสุดท้าย: ลองดึงข้อมูลอากาศที่ภูเก็ตแล้วทั้งแบบ \"ภูเก็ต\" และ \"Phuket\" …"),
  two: text("tool_calls ในรอบแรก: 2 รายการ\n - call_79e2b78832104940925e9678 get_weather {\"location\":\"กรุงเทพฯ\",…}\n - call_3426802e9b1f4ba49163d92b get_weather {\"location\":\"เชียงใหม่\",…}\n\nคำตอบสุดท้าย: วันนี้อากาศ:\n- **กรุงเทพฯ:** 33°C มีเมฆบางส่วน\n- **เชียงใหม่:** 27°C ฝนตกเล็กน้อย"),
  badContent: text("[llmClient] 400: Invalid request payload\nstatus: 400\nmessage: Invalid request payload"),
  nullContent: text("content: null\ntool_calls: 1 รายการ\nพิมพ์ตอบผู้ใช้ไม่ได้ — ยังไม่มีคำตอบ"),
};
