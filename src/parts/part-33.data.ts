import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-33.listings';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 33,
  "slug": "expense-report",
  "title": "รายงานสรุปยอดรายจ่าย",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'input', section: 'ตรวจ input ก่อนถึงสมุด', title: 'ตรวจ input ก่อนถึงสมุด', components: ['schema', 'safeParse', 'issues', 'path'] },
    { id: 'summary', section: 'ใบสรุปยอดตามหมวด', title: 'ใบสรุปยอดตามหมวด', components: ['groupBy', '_sum', 'null', '÷100'] },
    { id: 'report', section: 'พนักงานเล่าใบสรุปเป็นคำพูด', title: 'พนักงานเล่าใบสรุปเป็นคำพูด', components: ['createAgent', 'tools', 'JSON', 'state'] },
  ],
};

// src/lessons/06-expense-cli/37-expense-report.ts (lines 25–30 and 43–47) and src/probe/p33/e-valid.ts,
// as they are: made by parts/33-expense-report/gen-listings.mjs.
export const listings: Record<string, Listing> = { ...generated };

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash). Long outputs are cut and marked with "…".
// lesson = runs/lesson37.txt, probe-a…d = runs/, trace = runs/trace.txt, valid = runs/valid.txt.
export const outputs: Record<string, Block> = {
  issues: text(`problems: [
  'Too small: expected string to have >=1 characters',
  'Too small: expected number to be >0'
]`),
  valid: text(`valid input → true
data: { title: 'กาแฟ', amountBaht: 55 }`),
  parseCrash: text(`b-parse-crash.ts:4
const input = expenseInputSchema.parse({ title: "", amountBaht: -5 });
                                 ^

ZodError: [
  {
    "origin": "string",
    "code": "too_small",
    …
    "message": "Too small: expected string to have >=1 characters"
  },
  …`),
  whichField: text(`แบบใน lesson: [
  'Too small: expected string to have >=1 characters',
  'Too small: expected number to be >0'
]
บอกช่องด้วย: [
  'title: Too small: expected string to have >=1 characters',
  'amountBaht: Too small: expected number to be >0'
]

prettifyError:
✖ Too small: expected string to have >=1 characters
  → at title`),
  rawGroup: text(`groupBy ดิบ: [
  { _sum: { amountSatang: 5500 }, category: null },
  { _sum: { amountSatang: 18500 }, category: 'food' },
  { _sum: { amountSatang: 8550 }, category: 'travel' }
]`),
  divide: text(`totalBaht ที่ยังเป็นสตางค์: [
  { category: 'ไม่ระบุ', totalBaht: 5500 },
  { category: 'food', totalBaht: 18500 },
  { category: 'travel', totalBaht: 8550 }
]
totalBaht ที่หาร 100 แล้ว: [
  { category: 'ไม่ระบุ', totalBaht: 55 },
  { category: 'food', totalBaht: 185 },
  { category: 'travel', totalBaht: 85.5 }
]`),
  toolJson: text(`tool content: [{"category":"ไม่ระบุ","totalBaht":55},{"category":"food","totalBaht":185},{"category":"travel","totalBaht":85.5}]`),
  state4: text(`messages: 4
0 human tools=0 "สรุปรายจ่ายทั้งหมดแยกตามหมวดหมู่ให้หน่อย"
1 ai tools=1 ""
2 tool tools=0 "[{"category":"ไม่ระบุ","totalBaht":55},{"categ"
3 ai tools=0 "สรุปรายจ่ายรวมแยกตามหมวดหมู่ให้แล้วครับ | หมวด"`),
  noTools: text(`AI: ยังไม่มีข้อมูลรายจ่ายที่ให้มา จึงยังสรุปไม่ได้ครับ

กรุณาส่งข้อมูลรายจ่ายมาให้ เช่น
- วันที่
- รายการ
…`),
  read: text(`AI: สรุปรายจ่ายแยกตามหมวดหมู่ให้แล้วค่ะ

| หมวดหมู่ | ยอดรวม (บาท) |
|---|---|
| ไม่ระบุ | 55.00 |
| food | 185.00 |
| travel | 85.50 |
| **รวมทั้งหมด** | **325.50** |
…`),
};
