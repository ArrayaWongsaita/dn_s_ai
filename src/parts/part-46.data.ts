import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-46.listings';

export const listings = {
  ...generated,
  // The example shows the caller part of the same lesson file; each run needs its own output key.
  lessonRun: generated.lesson,
  lessonReject: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 46,
  slug: 'langgraph-interrupt-tools',
  title: 'หยุดกลางงาน: interrupt ใน tool',
  language: 'th',
  slideCount: 30,
};

export const topics: Topics = {
  topics: [
    {
      id: 'tool',
      section: 'interrupt() ในตัว tool',
      title: 'interrupt() ในตัว tool',
      tagline: 'หยุดตอนโมเดลขอเรียก แล้วขออนุมัติกลางงาน',
      components: ['ใบคำถาม', 'ใบตอบกลับ', 'แตกทาง', 'ToolMessage'],
    },
    {
      id: 'rerun',
      section: 'resume แล้ว tool เริ่มใหม่ทั้งก้อน',
      title: 'resume แล้ว tool เริ่มใหม่ทั้งก้อน',
      tagline: 'ผลข้างเคียงก่อน interrupt() จึงเกิดซ้ำ',
      components: ['สามโซนในฟังก์ชัน', 'ผลข้างเคียงหลังด่าน'],
    },
    {
      id: 'runtime',
      section: 'การหยุดที่วิ่งไม่ถึง runtime',
      title: 'การหยุดที่วิ่งไม่ถึง runtime',
      tagline: 'try/catch กลืน หรือไม่มีลิ้นชักให้จำ',
      components: ['exception', 'try/catch', 'checkpointer'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04 (deepseek-v4.1-flash): lesson 51, and src/probe/p46/* for the watchouts.
// Long output is trimmed with "…"; every slide that shows a trimmed or joined block says so in its notice.
export const outputs: Record<string, Block> = {
  interrupt: text(
    "interrupt:\n[\n  {\n    id: '3eb273abfe0d10f0136657263858e66a',\n    value: { action: 'send_email', to: 'bob@example.com',\n             subject: 'นัดประชุม', message: 'อนุมัติให้ส่งอีเมลนี้ไหม?' }\n  }\n]",
  ),
  lessonRun: text(
    "AI: ส่งอีเมลเรียบร้อยแล้วครับ …\n- **ถึง:** bob@example.com\n- **เรื่อง:** นัดประชุม",
  ),
  lessonReject: text(
    'tool: ผู้ใช้ไม่อนุมัติ — ยกเลิกการส่งอีเมล\nAI: ผู้ใช้ไม่อนุมัติการส่งอีเมลครับ — ระบบได้ยกเลิกการส่งแล้ว …',
  ),
  resumeShape: text(
    '  [ใน tool] approved = { approved: true }\ntool message: ผู้ใช้ไม่อนุมัติ — ยกเลิกการส่งอีเมล',
  ),
  safeOrder: text(
    "หยุดรอ — บันทึกมี 0 แถว\nresume แล้ว — บันทึกมี 1 แถว: [ 'bob@example.com' ]",
  ),
  beforeGate: text(
    "  [ใน tool] เขียนบันทึกแล้ว: 1 แถว\nหยุดรอ — บันทึกมี 1 แถว\n  [ใน tool] เขียนบันทึกแล้ว: 2 แถว\nresume แล้ว — บันทึกมี 2 แถว: [ 'bob@example.com', 'bob@example.com' ]",
  ),
  noCheckpointer: text(
    '__interrupt__: undefined\n--- tool\nGraphValueError: No checkpointer set\n\nTroubleshooting URL: https://docs.langchain.com/…\n--- ai\nไม่สามารถส่งอีเมลได้ครับ — ระบบส่งอีเมลตอบกลับมาว่า: …',
  ),
};
