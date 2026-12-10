import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-71.listings';
import { outputs as generatedOutputs } from './part-71.outputs';

// The same two files, shown at different line ranges on different slides.
export const listings: Record<string, Listing> = {
  ...generated,
};

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 71,
  "slug": "hybrid-search",
  "title": "Hybrid search: รวมสองอันดับด้วย id",
  "language": "th",
  "slideCount": 29
};

export const topics: Topics = {
  topics: [
    {
      id: 'seven',
      section: 'คลัง 7 ใบ กับสองการค้น',
      title: 'คลัง 7 ใบ กับสองการค้น',
      components: ['การ์ด 7 ผสม', 'กอง vector', 'กอง keyword', 'การ์ดที่หาย'],
    },
    {
      id: 'ids',
      section: 'รวมสองกองด้วย id',
      title: 'รวมสองกองด้วย id',
      components: ['rowid = id', 'key สองฝั่ง', 'find กลับเป็นข้อความ'],
    },
    {
      id: 'read',
      section: 'อ่านกองที่รวมแล้ว',
      title: 'อ่านกองที่รวมแล้ว',
      components: ['แต้มสองครั้ง/ครั้งเดียว/ศูนย์', 'สองใบแรกขัดกัน'],
    },
  ],
};

export const outputs: Record<string, Block> = {
  ...generatedOutputs,
};
