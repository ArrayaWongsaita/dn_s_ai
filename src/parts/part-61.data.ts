import type { Block, Listing, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-61.listings';

// The same two files, shown at different line ranges on different slides.
export const listings: Record<string, Listing> = {
  ...generated,
  lessonLists: generated.lesson,
  lessonFuse: generated.lesson,
  lessonContext: generated.lesson,
  rrfFunction: generated.keyword,
};

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 61,
  "slug": "rag-hybrid",
  "title": "RAG แบบผสม: keyword + vector ด้วย RRF",
  "language": "th",
  "slideCount": 40
};

export const topics: Topics = {
  topics: [
    { id: 'twolists', section: 'สองอันดับที่เก่งคนละเรื่อง', title: 'สองอันดับที่เก่งคนละเรื่อง', components: ['คะแนน keyword', 'ระยะ vector', 'จุดที่ไม่ตรงกัน'] },
    { id: 'rrf', section: 'RRF: รวมอันดับ ไม่รวมคะแนน', title: 'RRF: รวมอันดับ ไม่รวมคะแนน', components: ['1/(k + rank)', 'k = 60', 'บวกสะสมข้ามลิสต์', 'เรียงแล้วตัด'] },
    { id: 'hybrid', section: 'ประกอบเป็น RAG แบบผสม', title: 'ประกอบเป็น RAG แบบผสม', components: ['ลิสต์ชนิดเดียวกัน', 'slice(0, 2)', 'context จากกองที่รวม'] },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (mistral-embed 1024, sqlite-vec v0.1.9, SQLite 3.54.1).
// lesson 67 is the repo's file; rankings / rawSum / mismatch / noFilter are probes written for this Part
// (src/probe/p61, not shipped with the course). Long lines are cut with "…" and the slide says so.
export const outputs: Record<string, Block> = {
  // lesson 67, from "vector top:" to the last fused line (the AI line is cut, see the slide).
  lessonFuse: text(
    "fused top:\n" +
      "0.0328 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ โดยแจ้งหัวหน้าล่วงหน้า\n" +
      "0.0323 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน และแนบใบรับรองแพทย์หากลาเกิน 3 วัน\n" +
      "…",
  ),
  // lesson 67's last line (the lines above it are on the slide before).
  lessonContext: text("AI: WFH ได้ 2 วันต่อสัปดาห์ (โดยแจ้งหัวหน้าล่วงหน้า)"),
  // probe A: both rankings for the lesson's question, sentences cut at the first "…".
  rankings: text(
    "question: WFH ได้กี่วัน\n" +
      "\n" +
      "vector ranking (distance น้อย = ใกล้):\n" +
      "0.5335 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ …\n" +
      "0.6274 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน …\n" +
      "…\n" +
      "\n" +
      "keyword ranking (bigram ของคำถาม 11 ตัว):\n" +
      '0.4545 ["ได","ด้","่ว","วั","ัน"] พนักงานสามารถทำงานจากบ้านได้ …\n' +
      '0.2727 ["่ว","วั","ัน"] การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน …\n' +
      '0.2727 ["ี่","วั","ัน"] การเบิกค่าเดินทางต้องมีใบเสร็จ …\n' +
      "…",
  ),
  // probe C: the same question, adding the raw scores and sorting the wrong way.
  rawSum: text(
    "บวกคะแนนดิบ (distance + keywordScore) แล้วเรียงจากน้อยไปมาก:\n" +
      "0.8148 (distance 0.6330 + keyword 0.1818) พนักงานใหม่มีสิทธิลาพักร้อน …\n" +
      "0.8672 (distance 0.6854 + keyword 0.1818) บริษัทมีประกันสุขภาพให้พนักงาน …\n" +
      "0.9002 (distance 0.6275 + keyword 0.2727) การลาป่วยต้องแจ้งหัวหน้า …\n" +
      "0.9310 (distance 0.6583 + keyword 0.2727) การเบิกค่าเดินทางต้องมีใบเสร็จ …\n" +
      "0.9885 (distance 0.5339 + keyword 0.4545) พนักงานสามารถทำงานจากบ้าน …",
  ),
  // probe D: one list of objects, one list of strings — the Map never meets the same card twice.
  mismatch: text(
    "ลิสต์เวกเตอร์เป็น object: 2 รายการ (ควรได้ 5)\n" +
      "0.0164 object พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ …\n" +
      "0.0164 string พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ …\n" +
      "\n" +
      "map เป็น text ก่อน: 2 รายการ\n" +
      "0.0328 พนักงานสามารถทำงานจากบ้านได้ 2 วันต่อสัปดาห์ …\n" +
      "0.0323 การลาป่วยต้องแจ้งหัวหน้าก่อนเริ่มงาน …",
  ),
  // probe E: asking "WFH" with and without the score > 0 filter.
  noFilter: text(
    'question: "WFH"\n' +
      "keyword ที่กรอง score > 0 แล้ว: 0 ใบ\n" +
      "keyword ที่ไม่กรอง: 5 ใบ (ได้คะแนน 0 ทุกใบ)\n" +
      "กรองแล้ว rrf(...).slice(0, 2):\n" +
      "  0.0164 พนักงานสามารถทำงานจากบ้าน…\n" +
      "  0.0161 การลาป่วยต้องแจ้งหัวหน้า…\n" +
      "\n" +
      "ไม่กรอง rrf(...).slice(0, 2):\n" +
      "  0.0323 การลาป่วยต้องแจ้งหัวหน้า…\n" +
      "  0.0320 พนักงานใหม่มีสิทธิลาพักร้อน…",
  ),
};
