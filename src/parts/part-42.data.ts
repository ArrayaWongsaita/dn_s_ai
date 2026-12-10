import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-42.listings';

export const listings = {
  ...generated,
  // The counter run uses the same lesson 47 file with the second output.
  lesson47counter: generated.lesson47,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 42,
  slug: 'langgraph-subgraph',
  title: 'กราฟซ้อนกราฟ: เอากราฟไปเป็นสถานี',
  language: 'th',
  slideCount: 36,
};

export const topics: Topics = {
  topics: [
    {
      id: 'child',
      section: 'กราฟลูก: เอากราฟไปเป็นสถานี',
      title: 'กราฟลูก: เอากราฟไปเป็นสถานี',
      tagline: 'กราฟที่ compile แล้ว กลายเป็นสถานีเดียวของกราฟแม่',
      components: ['compile', 'addNode', 'ช่องที่มีชื่อตรงกัน'],
    },
    {
      id: 'private',
      section: 'state คนละชุด: แมปเข้า-ออกเอง',
      title: 'state คนละชุด: แมปเข้า-ออกเอง',
      tagline: 'schema คนละชุด: ส่งเข้า-ส่งออกในสถานีของแม่',
      components: ['แมปเข้า', 'await invoke', 'แมปออก'],
    },
    {
      id: 'modes',
      section: 'checkpointer ของกราฟลูก',
      title: 'checkpointer ของกราฟลูก',
      tagline: 'จำข้ามการเรียกไหม: false / ไม่ระบุ / true',
      components: ['false', 'ไม่ระบุ', 'true'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): lessons 46–47 and src/probe/p42.
// Long outputs are trimmed with "…"; the probe slides say so in their notice.
export const outputs: Record<string, Block> = {
  lesson46: text("{ foo: 'hello → start → sub' }"),
  lesson47: text(
    "private state: { foo: 'hello private state', result: 'HELLO PRIVATE STATE' }",
  ),
  lesson47counter: text('stateless second: { result: 1 }\nper-thread second: { result: 2 }'),
  sharedExtra: text("ผลของแม่: { foo: 'hello+private' }"),
  typeError: text(
    "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
  ),
  emptyResult: text(
    "ไม่ return: { foo: 'hello', result: '' }\nreturn ผิด key: { foo: 'hello', result: '' }",
  ),
  modes: text('false: 1\nไม่ระบุ: 1\ntrue: 2'),
  modeError: text('error: checkpointer: true cannot be used for root graphs.'),
};
