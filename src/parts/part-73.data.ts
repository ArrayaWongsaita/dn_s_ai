import type { PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-73.listings';
import { outputs as generatedOutputs } from './part-73.outputs';

// The lesson, exact; the output slices are generated from the real runs.
export const listings = { ...generated };
export const outputs = { ...generatedOutputs };

export const meta: PartMeta = {
  course: 'llm-api',
  part: 73,
  slug: 'query-rewrite',
  title: 'Query rewrite: ถามสั้น ให้ครัวเขียนคำถามเพิ่ม',
  language: 'th',
  slideCount: 29,
};

export const topics: Topics = {
  topics: [
    {
      id: 'query',
      section: 'คำถามสั้น = ค้นแค่มุมเดียว',
      title: 'คำถามสั้น = ค้นแค่มุมเดียว',
      components: ['จุดจาก embed', 'วง top-k', 'การ์ดนอกวง'],
    },
    {
      id: 'rewrite',
      section: 'ให้ครัวเขียนคำถามใหม่',
      title: 'ให้ครัวเขียนคำถามใหม่',
      components: ['schema 1–3', 'prompt 3 กฎ', 'withStructuredOutput'],
    },
    {
      id: 'merge',
      section: 'ค้นทุกคำถาม แล้วรวมใบซ้ำ',
      title: 'ค้นทุกคำถาม แล้วรวมใบซ้ำ',
      components: ['loop ทุกคำถาม', 'Map เก็บใบแรก', 'sort + slice'],
    },
  ],
};
