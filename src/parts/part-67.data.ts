import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-67.listings';
import { outputs as generatedOutputs } from './part-67.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 67,
  "slug": "llm-as-judge",
  "title": "LLM-as-judge: ให้โมเดลตรวจคำตอบ",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    {
      id: 'judge',
      section: 'judge: โมเดลอีกตัวให้คะแนน',
      title: 'judge: โมเดลอีกตัวให้คะแนน',
      components: ['rubric', 'คำถาม+คำตอบ', 'schema', 'threshold'],
    },
    {
      id: 'missing',
      section: 'judge ที่ขาดข้อมูล',
      title: 'judge ที่ขาดข้อมูล',
      components: ['rubric กว้าง', 'ไม่มีคำถาม', 'ไม่มีหลักฐาน'],
    },
    {
      id: 'trust',
      section: 'เชื่อคะแนนได้แค่ไหน',
      title: 'เชื่อคะแนนได้แค่ไหน',
      components: ['rubric มีระดับ', 'judge คนละครัว', 'calibrate'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...generatedListings };
export const outputs: Record<string, Block> = { ...generatedOutputs };
