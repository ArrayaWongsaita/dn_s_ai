import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as lessonListings } from './part-69.listings';
import { outputs as lessonOutputs } from './part-69.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 69,
  "slug": "prompt-injection",
  "title": "prompt injection: คำสั่งที่แฝงมากับข้อมูล",
  "language": "th",
  "slideCount": 43
};

export const topics: Topics = {
  topics: [
    {
      id: 'inject',
      section: 'คำสั่งที่มาในข้อมูล',
      title: 'คำสั่งที่มาในข้อมูล',
      components: ['ข้อมูลจากข้างนอก', 'คำสั่งที่แฝง', 'ใบเบิก'],
    },
    {
      id: 'prompt',
      section: 'system prompt: ชั้นที่ 1',
      title: 'system prompt: ชั้นที่ 1',
      components: ['systemPrompt', 'กฎเฉพาะ tool'],
    },
    {
      id: 'gate',
      section: 'ด่าน HITL: ชั้นที่ 2',
      title: 'ด่าน HITL: ชั้นที่ 2',
      components: ['interruptOn', 'name ของ tool'],
    },
    {
      id: 'percall',
      section: 'per_call: หนึ่งใบเบิก หนึ่งคำตอบ',
      title: 'per_call: หนึ่งใบเบิก หนึ่งคำตอบ',
      components: ['batched', 'per_call', 'value', 'id'],
    },
    {
      id: 'answer',
      section: 'ตอบกลับด่านให้ครบวง',
      title: 'ตอบกลับด่านให้ครบวง',
      components: ['decisions', 'Command', '$ZodError'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...lessonListings };
export const outputs: Record<string, Block> = { ...lessonOutputs };
