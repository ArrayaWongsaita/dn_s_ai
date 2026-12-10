import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-32.listings';

export const listings = { ...generated };

export const meta: PartMeta = {
  course: 'llm-api',
  part: 32,
  slug: 'expense-resume',
  title: 'ถาม y/n ก่อนลบ แล้วไปต่อ',
  language: 'th',
  slideCount: 28,
};

export const topics: Topics = {
  topics: [
    {
      id: 'turn',
      section: 'หนึ่งเทิร์นที่หยุดกลางทาง',
      title: 'หนึ่งเทิร์นที่หยุดกลางทาง',
      tagline: 'invoke อาจหยุดก่อนได้คำตอบ',
      components: ['__interrupt__', 'actionRequests', 'rl.question'],
    },
    {
      id: 'decisions',
      section: 'decisions ต้องตรงใบ',
      title: 'decisions ต้องตรงใบ',
      tagline: 'ตอบใบไหน ไปใบนั้น',
      components: ['สองใบในเทิร์นเดียว', 'approve / reject', 'Command({ resume })'],
    },
    {
      id: 'loop',
      section: 'วนจนจบ',
      title: 'วนจนจบ',
      tagline: 'ตอบครั้งเดียวอาจไม่พอ',
      components: ['while', 'Command', 'messages.at(-1)'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. Long outputs are cut with "…" and every slide that
// shows a cut output carries a notice. Probe outputs are marked as experimental code.
export const outputs: Record<string, Block> = {
  paused: text(`ตัวอย่างรายการ id=9 (กาแฟ 65 บาท)
…
คุณ: ลบรายการ id 9

🔐 ขออนุมัติ: delete_expense
   args: {"id":9}
    ⚠️ ต้องอนุมัติก่อนลบรายการ
อนุมัติ? (y/n): …`),
  twoSlips: text(`คุณ: ลบรายการ id 22 และ id 21 ทั้งสองรายการ

🔐 ขออนุมัติ: delete_expense
   args: {"id":22}
อนุมัติ? (y/n): n
…
🔐 ขออนุมัติ: delete_expense
   args: {"id":21}
อนุมัติ? (y/n): y
AI: ผลการดำเนินการครับ
- **id 21** — ลบสำเร็จ: "ขนมปังทดสอบลบ" 25 บาท
- **id 22** — ไม่ได้ลบ เนื่องจากไม่ได้รับการอนุมัติ`),
  loop: text(`คุณ: ลบรายการ id 24 ก่อน ถ้าไม่ได้รับอนุมัติให้ลบ id 23 แทน
🔐 ขออนุมัติ: delete_expense
   args: {"id":24}
อนุมัติ? (y/n): n
…
🔐 ขออนุมัติ: delete_expense
   args: {"id":23}
อนุมัติ? (y/n): y
AI: รายการ id 24 ถูกปฏิเสธการลบ (ไม่ได้รับอนุมัติ) จึงลบ id 23 ให้แทนเรียบร้อยแล้วค่ะ
- ลบสำเร็จ: id 23 "นมสดทดสอบลบ" 25 บาท
- ไม่ได้ลบ: id 24 "กาแฟสำหรับทดสอบลบ" 65 บาท`),
  blankAI: text(`AI (ก่อน resume): 
actionRequests: 1
AI (หลัง resume): ลบรายการเรียบร้อยแล้วครับ
…`),
  truthy: text(`ขออนุมัติ: delete_expense id=13
AI: ลบรายการ id 13 เรียบร้อยแล้วครับ …
rows left: 0`),
  missingDecision: text(`decisions: 1 requests: 2

Error: Number of human decisions (1) does not match number of hanging tool calls (2).`),
  singleIf: text(`ขออนุมัติ: id=19
AI: 
interrupts left: 1
rows left: 2
still waiting: [ { id: 20 } ]`),
};
