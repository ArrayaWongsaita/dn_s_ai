import type { PartMeta, Topics } from '../components/types';
import { listings as generatedListings } from './part-58.listings';
import { outputs as generatedOutputs } from './part-58.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 58,
  "slug": "sqlite-vec-metadata",
  "title": "ค้นให้แคบลงด้วย metadata",
  "language": "th",
  "slideCount": 33
};

export const topics: Topics = {
  topics: [
    { id: 'filter', section: 'กรองใน KNN query', title: 'กรองใน KNN query', components: ['ป้าย metadata', 'เงื่อนไข WHERE', 'k เป็นเพดาน'] },
    { id: 'columns', section: 'column สามแบบใน vec0', title: 'column สามแบบใน vec0', components: ['metadata', 'ข้อความแนบ +text', 'partition key'] },
  ],
};

export const listings = generatedListings;
export const outputs = generatedOutputs;
