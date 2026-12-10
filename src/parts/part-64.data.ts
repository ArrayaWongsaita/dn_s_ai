import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-64.listings';
import { outputs as generatedOutputs } from './part-64.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 64,
  "slug": "context-editing",
  "title": "ตัดผลลัพธ์เก่าเมื่อ context โต",
  "language": "th",
  "slideCount": 24
};

export const topics: Topics = {
  topics: [
    {
      id: 'edit',
      section: 'context editing: ตัด tool result เก่า',
      title: 'context editing: ตัด tool result เก่า',
      components: ['edits + ClearToolUsesEdit', 'trigger', 'keep', 'placeholder'],
    },
    {
      id: 'wrong',
      section: 'ตั้งค่าผิด: เงียบทั้งสองทาง',
      title: 'ตั้งค่าผิด: เงียบทั้งสองทาง',
      components: ['ค่าเริ่มต้น 100,000', 'keep 3', 'keep 0'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...generatedListings };
export const outputs: Record<string, Block> = { ...generatedOutputs };
