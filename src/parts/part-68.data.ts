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
      section: 'PII: ข้อมูลที่ต้องปิดก่อนถึงครัว',
      title: 'PII: ข้อมูลที่ต้องปิดก่อนถึงครัว',
      components: ['PII', 'สามทางที่รั่ว'],
    },
    {
      id: 'middleware',
      section: 'piiMiddleware: ด่านหน้าครัว',
      title: 'piiMiddleware: ด่านหน้าครัว',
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
