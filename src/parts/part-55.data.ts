import type { PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-55.listings';
import { outputs as generatedOutputs } from './part-55.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 55,
  "slug": "chunking",
  "title": "แบ่งเอกสารยาวเป็นชิ้น",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'why', section: 'ทำไมต้องแบ่งเอกสาร', title: 'ทำไมต้องแบ่งเอกสาร', components: ['หนึ่ง vector = ภาพรวม', 'การ์ดใบละเรื่อง', 'ผลจริง 5 การ์ด'] },
    { id: 'size', section: 'ขนาดและ overlap ของ chunk', title: 'ขนาดและ overlap ของ chunk', components: ['ขนาด', 'overlap', 'ป้าย id + source'] },
    { id: 'code', section: 'chunkText: ตัดในโค้ด', title: 'chunkText: ตัดในโค้ด', components: ['split ตามบรรทัด', 'buffer + size', 'overlap'] },
  ],
};

export const listings = generatedListings;
export const outputs = generatedOutputs;
