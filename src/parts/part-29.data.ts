import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-29.listings';

// `toolFormat` is the same source file as `tool`, shown with the formatted probe output.
export const listings = { ...generated, toolFormat: generated.tool };

export const meta: PartMeta = {
  course: 'llm-api',
  part: 29,
  slug: 'expense-service-tools',
  title: 'ห่อ service รายจ่ายเป็น tool',
  language: 'th',
  slideCount: 41,
};

export const topics: Topics = {
  topics: [
    {
      id: 'service',
      section: 'service: ประตูเดียวของรายจ่าย',
      title: 'service: ประตูเดียวของรายจ่าย',
      tagline: 'ฝ่ายบัญชีที่ทุกคำขอต้องผ่าน',
      components: ['expenseInputSchema', 'prisma', '5 ฟังก์ชัน'],
    },
    {
      id: 'money',
      section: 'เงิน: เก็บเป็นสตางค์',
      title: 'เงิน: เก็บเป็นสตางค์',
      tagline: 'สองทิศของหน่วยเงิน',
      components: ['toSatang', '÷100', 'Math.round'],
    },
    {
      id: 'crud',
      section: 'CRUD ห้ารายการ',
      title: 'CRUD ห้ารายการ',
      tagline: 'เพิ่ม ดู แก้ ลบ สรุป',
      components: ['addExpense', 'listExpenses', 'updateExpense', 'deleteExpense', 'summarizeExpenses'],
    },
    {
      id: 'tool',
      section: 'ห่อเป็น tool ให้ครัวเรียก',
      title: 'ห่อเป็น tool ให้ครัวเรียก',
      tagline: 'บัตรที่โมเดลอ่านแล้วเขียนใบเบิก',
      components: ['tool()', 'schema ต่อใบ', 'formatExpense', 'expenseTools'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. Long objects are joined to one line or cut with "…";
// every slide that shows a cut output carries a notice.
export const outputs: Record<string, Block> = {
  lesson32: text(`created: { id: 1, title: 'ข้าวผัด', amountSatang: 12000, spentAt: 2026-12-04T00:16:29.887Z, … }`),
  money: text(`created: { id: 1, title: 'ข้าวผัด', amountSatang: 12000, category: 'food', … }
updated: { id: 1, title: 'ข้าวผัด', amountSatang: 15000, category: 'food', … }
summary: [ { category: 'food', totalBaht: 150 } ]`),
  lesson32all: text(`created: { id: 1, title: 'ข้าวผัด', amountSatang: 12000, … }
updated: { id: 1, title: 'ข้าวผัด', amountSatang: 15000, … }
list: [ { id: 1, title: 'ข้าวผัด', amountSatang: 15000, … } ]
summary: [ { category: 'food', totalBaht: 150 } ]
deleted id: 1`),
  // Shown on the Example that introduces the tool definition; the call is described in the body.
  tool: text(`added: { id: 2, title: 'ค่าแท็กซี่', amountBaht: 85, category: 'travel', … }`),
  // `toolFormat` is the same listing as `tool`, shown with formatExpense's output.
  toolFormat: text(`{ id: 5, title: 'ข้าวมันไก่ probe C', amountBaht: 55, spentAt: '2026-12-04T00:18:02.836Z', … }`),
  probeD: text(`reused schema: Error: Received tool input did not match expected schema
Received tool input did not match expected schema

✖ Invalid input: expected string, received undefined
  → at title`),
  raw: text(`{
  amountSatang: 5500,
  spentAt: 2026-12-04T00:18:02.834Z,
  createdAt: …
}`),
  formattedCompare: text(`{
  amountBaht: 55,
  spentAt: '2026-12-04T00:18:02.836Z'
}`),
  lesson33all: text(`listed: [ { id: 2, title: 'ค่าแท็กซี่', amountBaht: 85, … } ]
updated: { id: 2, title: 'ค่าแท็กซี่', amountBaht: 95, … }
summary: [ { category: 'travel', totalBaht: 95 } ]
deleted: { id: 2, title: 'ค่าแท็กซี่', amountBaht: 95, … }`),
};
