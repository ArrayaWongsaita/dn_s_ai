import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-35.listings';

export const listings = {
  ...generated,
  // The two example slides show the same lesson file with different runs; each needs its own output key.
  first: generated.lesson,
  second: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 35,
  slug: 'langgraph-state',
  title: 'แฟ้มออเดอร์: คืนแค่ช่องที่เปลี่ยน',
  language: 'th',
  slideCount: 20,
};

export const topics: Topics = {
  topics: [
    {
      id: 'update',
      section: 'คืนแค่ช่องที่เปลี่ยน',
      title: 'คืนแค่ช่องที่เปลี่ยน',
      tagline: 'สถานีเขียนช่องไหน LangGraph เติมช่องนั้น',
      components: ['คืนบางช่อง', 'เติมเฉพาะช่อง', 'ทับค่าเดิม'],
    },
    {
      id: 'start',
      section: 'ค่าเริ่มต้นของช่อง',
      title: 'ค่าเริ่มต้นของช่อง',
      tagline: 'ก่อนสถานีแรก ช่องมีค่าอะไร',
      components: ['invoke', '.default()'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): the lesson first/second, and the no-default probe.
export const outputs: Record<string, Block> = {
  first: text("first: { count: 1, note: 'นับได้ 1 ครั้ง' }"),
  second: text("second: { count: 11, note: 'นับได้ 11 ครั้ง' }"),
  errNaN: text("error: Validation failed for field \"count\": [{\"expected\":\"number\",\"code\":\"invalid_type\",\"received\":\"NaN\",\"path\":[],\"message\":\"Invalid input: expected number, received NaN\"}]"),
};
