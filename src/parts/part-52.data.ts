import type { Block, PartMeta, Topics } from '../components/types';
import { listings as lesson } from './part-52.listings';
import { outputs as runs } from './part-52.outputs';

export const listings = {
  // Two slides show different blocks of the same lesson, each with its own output.
  lesson: lesson.lesson,
  retryRun: lesson.lesson,
  durabilityRun: lesson.lesson,
};

export const outputs: Record<string, Block> = runs;

export const meta: PartMeta = {
  course: 'llm-api',
  part: 52,
  slug: 'fault-tolerance',
  title: 'กราฟล้มแล้วไปต่อได้',
  language: 'th',
  slideCount: 23,
};

export const topics: Topics = {
  topics: [
    {
      id: 'retry',
      section: 'retryPolicy: แนบกฎลองใหม่ที่สถานี',
      title: 'retryPolicy: แนบกฎลองใหม่ที่สถานี',
      tagline: 'สถานีเดิมถูกเรียกซ้ำด้วยของเดิม จนผ่านหรือครบจำนวน',
      components: ['อาร์กิวเมนต์ที่สาม', 'maxAttempts', 'เวลารอ', 'retryOn'],
    },
    {
      id: 'durability',
      section: 'durability: จด state ตอนไหน',
      title: 'durability: จด state ตอนไหน',
      tagline: 'จะรอให้จดเสร็จก่อนไปต่อไหม',
      components: ['checkpointer', 'exit / async / sync'],
    },
  ],
};
