import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-45.listings';

export const listings: Record<string, Listing> = {
  ...generated,
  // The Example slide shows the same lesson file as the Code slide, with its own output key.
  run: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 45,
  slug: 'langgraph-interrupt-schema',
  title: 'interrupt + schema: ตรวจคำตอบที่ส่งกลับ',
  language: 'th',
  slideCount: 19,
};

export const topics: Topics = {
  topics: [
    {
      id: 'schema',
      section: 'responseSchema: ใบคำตอบที่มีแบบฟอร์ม',
      title: 'responseSchema: ใบคำตอบที่มีแบบฟอร์ม',
      tagline: 'ตรวจคำตอบที่ส่งกลับก่อนไปต่อ',
      components: ['responseSchema', 'response_schema', 'zod', 'default'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (tsx, @langchain/langgraph 1.7.6, zod 4.6.7).
// Long outputs are trimmed; each slide's notice says what was cut (…).
export const outputs: Record<string, Block> = {
  interruptCard: text("response_schema: {\n  type: 'object',\n  properties: {\n    approved: { type: 'boolean' },\n    note: { default: '', type: 'string' }\n  },\n  additionalProperties: false\n}"),
  run: text("resumed: { approved: true, note: '' }"),
  noSchema: text("interrupt:\n[\n  {\n    value: { question: 'อนุมัติหรือไม่?', details: 'คำขอลบข้อมูล' }\n  }\n]\n\nresumed: { approved: false, note: '' }"),
  retry: text('error name: $ZodError\nerror message: [\n  {\n    "expected": "object",\n    "code": "invalid_type",\n    "message": "Invalid input: expected object, received boolean"\n  }\n]\n\nretry: { approved: true, note: \'\' }'),
};
