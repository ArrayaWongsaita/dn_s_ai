import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-65.listings';
import { outputs as generatedOutputs } from './part-65.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 65,
  "slug": "model-routing",
  "title": "เลือกโมเดลให้ตรงกับงาน",
  "language": "th",
  "slideCount": 23
};

export const topics: Topics = {
  topics: [
    {
      id: 'route',
      section: 'เลือกโมเดลตามระดับงาน',
      title: 'เลือกโมเดลตามระดับงาน',
      components: ['cheapModel', 'ป้าย tier', 'ด่าน middleware', 'model ใน handler'],
    },
    {
      id: 'ceiling',
      section: 'เพดานของครัวเล็ก',
      title: 'เพดานของครัวเล็ก',
      components: ['maxTokens', 'token ที่ใช้คิด', 'finish_reason'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...generatedListings };
export const outputs: Record<string, Block> = { ...generatedOutputs };
