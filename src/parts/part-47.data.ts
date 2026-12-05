import type { Block, PartMeta, Topics } from '../components/types';
import { listings as lesson } from './part-47.listings';
import { outputs as runs } from './part-47.outputs';

export const listings = {
  // Two slides show different blocks of lesson 52, each with its own output.
  updatesRun: lesson.lesson52,
  valuesRun: lesson.lesson52,
  messagesNode: lesson.lesson53,
  jokeRun: lesson.lesson53,
};

export const outputs: Record<string, Block> = runs;

export const meta: PartMeta = {
  course: 'llm-api',
  part: 47,
  slug: 'langgraph-stream',
  title: 'ดูกราฟเดินทีละก้าวด้วย stream',
  language: 'th',
  slideCount: 27,
};

export const topics: Topics = {
  topics: [
    {
      id: 'stream',
      section: 'graph.stream(): เปิดสายของกราฟ',
      title: 'graph.stream(): เปิดสายของกราฟ',
      tagline: 'เห็นทีละก้าว ไม่ต้องรอจบ',
      components: ['อาร์กิวเมนต์', 'await + for await', 'รูปของก้อน'],
    },
    {
      id: 'values',
      section: 'values: แฟ้มทั้งใบทุกก้าว',
      title: 'values: แฟ้มทั้งใบทุกก้าว',
      tagline: 'ทุกก้าว (รอบ) ได้ของครบทุกช่อง',
      components: ['ก้อนแรกคือ input', 'ก้าวที่ไม่เปลี่ยน'],
    },
    {
      id: 'messages',
      section: 'messages: คำของโมเดลทีละคำ',
      title: 'messages: คำของโมเดลทีละคำ',
      tagline: 'ฟังครัวพูดขณะทำ',
      components: ['สถานีที่เรียก invoke', 'คู่ [chunk, metadata]'],
    },
  ],
};
