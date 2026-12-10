import type { PartMeta, Topics } from '../components/types';
import { listings as lessonListings } from './part-68.listings';
import { outputs as lessonOutputs } from './part-68.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 68,
  "slug": "guardrails-pii",
  "title": "Guardrails: ซ่อนข้อมูลส่วนตัวก่อนถึงโมเดล",
  "language": "th",
  "slideCount": 39
};

export const topics: Topics = {
  topics: [
    {
      id: 'pii',
      section: 'PII: ข้อมูลที่ปิดก่อนถึงโมเดล',
      title: 'PII: ข้อมูลที่ปิดก่อนถึงโมเดล',
      tagline: 'ข้อมูลที่ชี้ตัวคนได้ และทางที่มันออกไป',
      components: ['PII', 'สามทางที่รั่ว', 'ด่านก่อน request'],
    },
    {
      id: 'middleware',
      section: 'piiMiddleware: ด่านหน้าโมเดล',
      title: 'piiMiddleware: ด่านหน้าโมเดล',
      tagline: 'ด่านที่ LangChain ให้มา',
      components: ['applyToInput', 'applyToOutput', 'applyToToolResults'],
    },
    {
      id: 'strategy',
      section: 'strategy: จะทับด้วยอะไร',
      title: 'strategy: จะทับด้วยอะไร',
      components: ['redact', 'mask', 'hash', 'block'],
    },
    {
      id: 'detector',
      section: 'detector: หาอะไรได้บ้าง',
      title: 'detector: หาอะไรได้บ้าง',
      components: ['5 ชนิด', 'custom detector', 'ขอบเขต'],
    },
  ],
};

export const listings = { ...lessonListings };
export const outputs = { ...lessonOutputs };
