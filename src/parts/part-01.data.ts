import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 1,
  "slug": "first-api-call",
  "title": "เรียก LLM ครั้งแรกด้วย axios",
  "language": "th",
  "slideCount": 41
};

export const topics: Topics = {
  topics: [
    { id: 'env', section: 'เตรียมเครื่อง: .env', title: 'เตรียมเครื่อง: .env', components: ['API_KEY', 'BASE_URL', 'LLM_MODEL', 'env'] },
    { id: 'request', section: 'ส่งใบสั่ง: request', title: 'ส่งใบสั่ง: request', components: ['url', 'model', 'messages', 'Authorization', 'await'] },
    { id: 'response', section: 'แกะจาน: response', title: 'แกะจาน: response', components: ['data', 'choices[0]', 'message.content'] },
  ],
};

// Code the slides show, with its real output: name -> listing, name -> output.
// `call` is src/lessons/01-api-basics/01-axios-call.ts on the solutions branch, as it is.
export const listings: Record<string, Listing> = {
  setup: { lang: 'bash', status: 'verified', reason: '', code: 'pnpm run 00' },
  call: {
    lang: 'ts',
    status: 'verified',
    reason: '',
    code: `import axios from "axios";
import { env } from "../../configs/env.config.js";

// lesson นี้เขียน axios ตรง ๆ เพื่อให้เห็นว่า request ประกอบด้วยอะไรบ้าง
// (lesson 02 เป็นต้นไปใช้ instance กลางจาก src/configs/axios.config.ts)

const question = "ทำไมท้องฟ้าถึงสีฟ้า ตอบเป็นภาษาไทย";

const response = await axios.post(
  \`\${env.BASE_URL}/chat/completions\`,
  {
    model: env.LLM_MODEL,
    messages: [{ role: "user", content: question }],
  },
  {
    headers: {
      Authorization: \`Bearer \${env.API_KEY}\`,
    },
  },
);

console.log("response", response.data.choices[0].message.content);`,
  },
};

// Real runs, 2026-12-03. The model's answer runs to several paragraphs: the slides show its start and mark the cut with "…".
export const outputs: Record<string, Block> = {
  setup: {
    lang: 'text',
    info: 'text',
    text: `--- environment ---
✅ API_KEY
✅ BASE_URL
✅ LLM_MODEL
…
พร้อมเรียน 🎉`,
  },
  call: {
    lang: 'text',
    info: 'text',
    text: `response ท้องฟ้าเป็นสีฟ้าเพราะ **การกระเจิงแสงแบบเรย์ลี (Rayleigh scattering)** ในบรรยากาศ

- แสงจากดวงอาทิตย์เป็นแสงสีขาว ซึ่งประกอบด้วยหลายสี …`,
  },
  run: {
    lang: 'text',
    info: 'text',
    text: `$ pnpm run 01
response ท้องฟ้าเป็นสีฟ้าเพราะ **การกระเจิงแสงแบบเรย์ลี (Rayleigh scattering)** ในบรรยากาศ

- แสงจากดวงอาทิตย์เป็นแสงสีขาว ซึ่งประกอบด้วยหลายสี …`,
  },
  missingKey: {
    lang: 'text',
    info: 'text',
    text: `✖ Invalid input: expected string, received undefined
  → at API_KEY`,
  },
  responseData: {
    lang: 'text',
    info: 'text',
    text: `{
  model: 'deepseek-v4.1-flash',
  choices: [
    { index: 0, finish_reason: 'stop',
      message: { role: 'assistant', content: 'เพราะโมเลกุล…' } }
  ],
  usage: { prompt_tokens: 53, completion_tokens: 96, total_tokens: 149 },
  …
}`,
  },
};
