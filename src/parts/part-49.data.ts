import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-49.listings';

export const listings: Record<string, Listing> = {
  ...generated,
  // The example shows the same lesson file as the code slide, with its own output key.
  run: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 49,
  slug: 'store-memory',
  title: 'store: ความจำข้าม thread',
  language: 'th',
  slideCount: 27,
};

export const topics: Topics = {
  topics: [
    {
      id: 'address',
      section: 'namespace: ที่อยู่ของความจำ',
      title: 'namespace: ที่อยู่ของความจำ',
      tagline: 'ชั้นไหน ซองอะไร',
      components: ['namespace', 'key', 'value'],
    },
    {
      id: 'readwrite',
      section: 'put กับ search: เขียนแล้วอ่าน',
      title: 'put กับ search: เขียนแล้วอ่าน',
      tagline: 'หย่อนซองลงตู้ แล้วเปิดดูทั้งชั้น',
      components: ['put', 'search', 'item'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (tsx, @langchain/langgraph 1.7.6).
// Long outputs are trimmed; each slide's notice says what was cut (…).
export const outputs: Record<string, Block> = {
  crossThread: text("table 1: { memory: 'พิซซ่า' }\ntable 2 state before its first run: {}\ntable 2: { memory: 'พิซซ่า' }"),
  run: text("items: [\n  { value: { food: 'พิซซ่า' }, key: 'pref-food', … },\n  { value: { drink: 'กาแฟ' }, key: 'pref-drink', … }\n]"),
  sharedNamespace: text("items: [\n  { userId: 'user-1', food: 'พิซซ่า' },\n  { userId: 'user-2', food: 'ซูชิ' }\n]"),
  queryNoIndex: text("items: [\n  { value: { food: 'พิซซ่า' }, key: 'pref-food', … },\n  { value: { drink: 'กาแฟ' }, key: 'pref-drink', … }\n]"),
};
