import type { PartMeta, Topics } from '../components/types';
import { listings as lesson } from './part-51.listings';
import { outputs as runs } from './part-51.outputs';

// Every slide shows a different block of the same lesson file; `lines` picks the block.
export const listings = lesson;
export const outputs = runs;

export const meta: PartMeta = {
  course: 'llm-api',
  part: 51,
  slug: 'multi-agent',
  title: 'หัวหน้าส่งงานให้ผู้เชี่ยวชาญ',
  language: 'th',
  slideCount: 37,
};

export const topics: Topics = {
  topics: [
    {
      id: 'expert',
      section: 'ผู้เชี่ยวชาญ: งานเดียว',
      title: 'ผู้เชี่ยวชาญ: งานเดียว',
      tagline: 'agent ตัวเล็กที่ถือบัตรชุดเดียว',
      components: ['tools', 'systemPrompt', 'ไม่มีความจำของตัวเอง'],
    },
    {
      id: 'wrap',
      section: 'ห่อผู้เชี่ยวชาญเป็นบัตร',
      title: 'ห่อผู้เชี่ยวชาญเป็นบัตร',
      tagline: 'ให้หัวหน้าเรียกได้',
      components: ['ฟังก์ชัน async', 'name / description', 'schema question'],
    },
    {
      id: 'boss',
      section: 'หัวหน้า: บัตรคือผู้เชี่ยวชาญ',
      title: 'หัวหน้า: บัตรคือผู้เชี่ยวชาญ',
      tagline: 'เลือกเองว่าใครทำ',
      components: ['วงจรซ้อน', 'ใบเบิกหลายใบ', 'สิ่งที่หัวหน้าเห็น', 'ราคา'],
    },
  ],
};
