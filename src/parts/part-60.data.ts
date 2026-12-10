import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as lessonListings } from './part-60.listings';
import { outputs as lessonOutputs } from './part-60.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 60,
  "slug": "rag-semantic",
  "title": "RAG แบบความหมาย",
  "language": "th",
  "slideCount": 35
};

export const topics: Topics = {
  topics: [
    {
      id: 'index',
      section: 'เตรียมคลัง: embed เอกสารเก็บลง vec_chunks',
      title: 'เตรียมคลัง: embed เอกสารเก็บลง vec_chunks',
      components: ['embed', 'replaceChunks', 'source/category'],
    },
    {
      id: 'search',
      section: 'ค้นด้วยความหมาย: embed คำถาม + KNN top-k',
      title: 'ค้นด้วยความหมาย: embed คำถาม + KNN top-k',
      components: ['embed คำถาม', 'searchChunks', 'distance'],
    },
    {
      id: 'answer',
      section: 'ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ',
      title: 'ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ',
      components: ['context', 'buildRagPrompt', 'llm.invoke'],
    },
  ],
};

export const listings: Record<string, Listing> = { ...lessonListings };
export const outputs: Record<string, Block> = {
  ...lessonOutputs,
  searchCode: lessonOutputs.topChunks!,
  answerCode: lessonOutputs.answer!,
};
