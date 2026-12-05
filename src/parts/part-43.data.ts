import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-43.listings';

export const listings = {
  ...generated,
  // Two examples show excerpts of the same lesson file; each run needs its own output key.
  replayRun: generated.lesson,
  forkRun: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 43,
  slug: 'langgraph-time-travel',
  title: 'ย้อนเวลากลับไปจุดเดิมของกราฟ',
  language: 'th',
  slideCount: 30,
};

export const topics: Topics = {
  topics: [
    {
      id: 'leaf',
      section: 'ใบที่ย้อนกลับได้',
      title: 'ใบที่ย้อนกลับได้',
      tagline: 'แถวในประวัติกลายเป็นจุดเริ่มได้',
      components: ['ทวน values / next / step', 'checkpoint_id', 'วิธีเลือกใบ'],
    },
    {
      id: 'replay',
      section: 'ย้อนไปรันซ้ำ (replay)',
      title: 'ย้อนไปรันซ้ำ (replay)',
      tagline: 'ของเดิม จุดเดิม รันใหม่',
      components: ['null', 'target.config'],
    },
    {
      id: 'fork',
      section: 'แตกกิ่งใหม่ (fork)',
      title: 'แตกกิ่งใหม่ (fork)',
      tagline: 'ขีดแก้บนใบเก่า แล้วให้กราฟทำต่อ',
      components: ['updateState', 'ที่อยู่ของกิ่ง', 'invoke(null, branch)'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson, and probes D/E/F in the solutions repo (not in the course files).
export const outputs: Record<string, Block> = {
  replayRun: text('before: { count: 2 }\nreplay: { count: 2 }'),
  forkRun: text('fork: { count: 101 }'),
  history: text(
    '- step: 5 | { count: 101 }\n- step: 4 | { count: 100 }\n- step: 5 | { count: 2 }\n- step: 4 | { count: 1 }\n- step: 4 | { count: 2 }\n- step: 3 | { count: 1 }\n- step: 2 | { count: 1 }\n- step: 1 | { count: 1 }\n- step: 0 | { count: 0 }\n- step: -1 | { count: 0 }',
  ),
  snapshot: text(
    "values        : { count: 1 }\nnext          : [ 'tick' ]\nstep / source : 3 / loop\ncheckpoint_id : 1f1ef960-0958-6d91-8003-ec867ac98087",
  ),
  replayCalls: text(
    'invoke 1:\n  [tick] ถูกเรียกครั้งที่ 1 (count 0 → 1)\ninvoke 2:\n  [tick] ถูกเรียกครั้งที่ 2 (count 1 → 2)\nreplay:\n  [tick] ถูกเรียกครั้งที่ 3 (count 1 → 2)\nreplay: { count: 2 }\nจำนวน checkpoint ในเธรดตอนนี้: 8',
  ),
  forkAtEnd: text('snapshot ล่าสุด: { count: 2 } next: []\nfork: { count: 100 }'),
};
