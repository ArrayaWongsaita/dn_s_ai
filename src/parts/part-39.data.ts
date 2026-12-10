import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-39.listings';

export const listings = {
  ...generated,
  // The example shows the same lesson file as the code slides; its run needs its own output key.
  run: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 39,
  slug: 'langgraph-send',
  title: 'แจกงานทีละใบด้วย Send',
  language: 'th',
  slideCount: 25,
};

export const topics: Topics = {
  topics: [
    {
      id: 'why',
      section: 'ทำไมต้องมี Send',
      title: 'ทำไมต้องมี Send',
      tagline: 'ของหลายชิ้นในแฟ้มเดียว',
      components: ['ข้อจำกัดของป้ายทางแยก', 'Send', 'fan-out / map-reduce'],
    },
    {
      id: 'ticket',
      section: 'ใบงานหนึ่งใบมีอะไร',
      title: 'ใบงานหนึ่งใบมีอะไร',
      tagline: 'หนึ่งใบ = หนึ่ง Send',
      components: ['ชื่อสถานี', 'ของบนใบ', 'ป้ายทางแยกที่คืนใบ', 'สถานีเห็นแค่ของบนใบ'],
    },
    {
      id: 'merge',
      section: 'รวมผลกลับเข้าช่องเดียว',
      title: 'รวมผลกลับเข้าช่องเดียว',
      tagline: 'ทุกใบเขียนช่อง results ในรอบเดียว',
      components: ['ช่องเดียว', 'ช่องที่รวมค่า', 'ลำดับผล'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson, and probes A/B/C/G in the solutions repo (not in the course files).
export const outputs: Record<string, Block> = {
  run: text("results: [ 'ประมวลผล แมว', 'ประมวลผล สุนัข', 'ประมวลผล นก' ]"),
  errTopics: text(
    'error: Multiple errors occurred during superstep 1. …\n  - Cannot read properties of undefined (reading \'length\')\n  - Cannot read properties of undefined (reading \'length\')\n  - Cannot read properties of undefined (reading \'length\')',
  ),
  fullResult: text(
    'result: {\n  topics: [ \'แมว\', \'สุนัข\', \'นก\' ],\n  topic: undefined,\n  results: [ \'ประมวลผล แมว\', \'ประมวลผล สุนัข\', \'ประมวลผล นก\' ]\n}\ntopic: undefined',
  ),
  blankTicket: text(
    "results: [ 'ประมวลผล undefined', 'ประมวลผล undefined', 'ประมวลผล undefined' ]",
  ),
  noReducer: text(
    'error: Invalid update for channel "results" …\nLastValue can only receive one value per step.',
  ),
};
