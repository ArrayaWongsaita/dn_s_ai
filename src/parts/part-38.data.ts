import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-38.listings';

export const listings = {
  ...generated,
  // The example slide runs the same lesson file; the output key is named after the snippet.
  lesson: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 38,
  slug: 'langgraph-loops',
  title: 'ลูปในกราฟ: วนจนครบแล้วหยุด',
  language: 'th',
  slideCount: 24,
};

export const topics: Topics = {
  topics: [
    {
      id: 'loop',
      section: 'ลูป: ลูกศรวิ่งกลับสถานีเดิม',
      title: 'ลูป: ลูกศรวิ่งกลับสถานีเดิม',
      tagline: 'สถานีเดิมทำงานซ้ำจนเงื่อนไขบอกให้หยุด',
      components: ['ลูกศรย้อนกลับ', 'ทางออก END', 'ค่าเปลี่ยนทุกรอบ'],
    },
    {
      id: 'limit',
      section: 'recursionLimit: เพดานกันลูป',
      title: 'recursionLimit: เพดานกันลูป',
      tagline: 'เพดานขั้นของการเรียกครั้งเดียว',
      components: ['ตำแหน่ง config', 'จับ error'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): lesson 42 and src/probe/p38.
// The long error messages and the troubleshooting URL are trimmed with "…"; each slide says so.
export const outputs: Record<string, Block> = {
  lesson: text('result: { count: 5 }'),
  noExit: text(
    'name: GraphRecursionError\nerror: Recursion limit of 5 reached without hitting a stop condition. …',
  ),
  caught: text(
    'caught: GraphRecursionError\nmessage: Recursion limit of 5 reached without hitting a stop condition. …',
  ),
  tooLow: text(
    'limit 5: error: Recursion limit of 5 reached without hitting a stop condition. …\nlimit 6: { count: 5 }',
  ),
  nested: text(
    'runs: 25\nerror: Recursion limit of 25 reached without hitting a stop condition. …',
  ),
};
