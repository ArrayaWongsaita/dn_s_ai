import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as lessonListings } from './part-66.listings';
import { outputs as lessonOutputs } from './part-66.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 66,
  "slug": "eval-harness",
  "title": "eval harness: ชุดตรวจที่รันซ้ำได้",
  "language": "th",
  "slideCount": 30
};

export const topics: Topics = {
  topics: [
    {
      id: 'harness',
      section: 'eval harness: ชุดตรวจที่รันซ้ำได้',
      title: 'eval harness: ชุดตรวจที่รันซ้ำได้',
      components: ['ไฟล์ชุดตรวจ', '5 แถว', 'ผลรันจริง'],
    },
    {
      id: 'case',
      section: 'case: หนึ่งแถวของใบตรวจ',
      title: 'case: หนึ่งแถวของใบตรวจ',
      components: ['name', 'run', 'assert.equal', 'deepEqual'],
    },
    {
      id: 'runner',
      section: 'runner: วิ่งทุก case แล้วสรุป',
      title: 'runner: วิ่งทุก case แล้วสรุป',
      components: ['for...of', 'try/catch', 'passed + สรุป'],
    },
    {
      id: 'exit',
      section: 'exit code: ป้ายผลที่เครื่องอ่าน',
      title: 'exit code: ป้ายผลที่เครื่องอ่าน',
      components: ['process.exitCode', 'process.exit', '0 กับ 1'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...lessonListings };
export const outputs: Record<string, Block> = { ...lessonOutputs };
