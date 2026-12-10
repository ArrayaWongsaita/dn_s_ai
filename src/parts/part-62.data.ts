import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as lessonListings } from './part-62.listings';
import { outputs as lessonOutputs } from './part-62.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 62,
  "slug": "dynamic-system-prompt",
  "title": "system prompt เปลี่ยนตามบริบท",
  "language": "th",
  "slideCount": 28
};

export const topics: Topics = {
  topics: [
    {
      id: 'middleware',
      section: 'dynamicSystemPromptMiddleware',
      title: 'ด่านที่เขียนโน้ตใหม่',
      components: ['contextSchema', 'fn(state, runtime)', 'middleware: [...]', 'context'],
    },
    {
      id: 'sources',
      section: 'ข้อมูลจาก context หรือ state',
      title: 'ข้อความโน้ตมาจากไหน',
      components: ['runtime.context', 'state.messages', 'contextSchema'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...lessonListings };
export const outputs: Record<string, Block> = { ...lessonOutputs, lesson: lessonOutputs.thEn! };
