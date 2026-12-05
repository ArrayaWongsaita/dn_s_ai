import type { Block, Listing, PartMeta } from '../components/types';
import { listings as generatedListings } from './part-65.listings';
import { outputs as generatedOutputs } from './part-65.outputs';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 65,
  "slug": "model-routing",
  "title": "เลือกโมเดลให้ตรงกับงาน",
  "language": "th",
  "slideCount": 18
};

export const listings: Record<string, Listing> = { ...generatedListings };
export const outputs: Record<string, Block> = { ...generatedOutputs };
