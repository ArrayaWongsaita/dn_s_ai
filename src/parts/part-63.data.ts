import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-63.listings';
import { outputs as generatedOutputs } from './part-63.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 63,
  "slug": "dynamic-tools",
  "title": "ให้โมเดลเห็น tool ตามสิทธิ์",
  "language": "th",
  "slideCount": 28
};

export const topics: Topics = {
  topics: [
    {
      id: 'filter',
      section: 'กรองบัตรตามสิทธิ์',
      title: 'กรองบัตรตามสิทธิ์',
      components: ['role', 'request.tools', 'filter ตามชื่อ', 'handler'],
    },
    {
      id: 'leak',
      section: 'ตัวกรองที่พลาดแล้วเงียบ',
      title: 'ตัวกรองที่พลาดแล้วเงียบ',
      components: ['ลืมส่ง tools', 'ชื่อไม่ตรง', 'role จาก state'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...generatedListings };
export const outputs: Record<string, Block> = { ...generatedOutputs };
