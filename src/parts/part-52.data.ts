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
  slideCount: 27,
};

export const topics: Topics = {
  topics: [
    {
      id: 'retry',
      section: 'retryPolicy: ติดกฎลองใหม่ที่สถานี',
      title: 'retryPolicy: ติดกฎลองใหม่ที่สถานี',
      tagline: 'พังชั่วคราวให้ลองใหม่เอง ไม่ต้องเขียน try/catch',
      components: ['ที่วางกฎ', 'maxAttempts', 'เวลารอ', 'retryOn'],
    },
    {
      id: 'durability',
      section: 'durability: เขียนลิ้นชักตอนไหน',
      title: 'durability: เขียนลิ้นชักตอนไหน',
      tagline: 'ช้าลงเพื่อแลกอะไร',
      components: ['checkpointer', 'exit / async / sync', 'จังหวะจด'],
    },
  ],
};
