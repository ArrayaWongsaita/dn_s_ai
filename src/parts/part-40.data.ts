import type { Block, PartMeta, Topics } from '../components/types';
import { listings as generated } from './part-40.listings';

export const listings = {
  ...generated,
  // The example slide shows the same lesson file as the code slide; its run needs its own output key.
  run: generated.lesson,
};

export const meta: PartMeta = {
  course: 'llm-api',
  part: 40,
  slug: 'langgraph-command',
  title: 'Command: เขียน state แล้วเลือกทางในก้าวเดียว',
  language: 'th',
  slideCount: 23,
};

export const topics: Topics = {
  topics: [
    {
      id: 'command',
      section: 'Command: update + goto',
      title: 'Command: update + goto',
      tagline: 'เขียนแฟ้มและเลือกสถานีในก้าวเดียว',
      components: ['update', 'goto', 'ends'],
    },
  ],
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04: the lesson with tsx, and the small experiment programs in src/probe/p40 (kept out of the
// course repo). Long outputs are cut and marked with "…".
const lessonRun = text('result: { value: 11 }');

export const outputs: Record<string, Block> = {
  lesson: lessonRun,
  run: lessonRun,
  updateOnly: text('{ value: 15 }'),
  gotoFromState: text("{ amountBaht: 350, level: 'auto อนุมัติ' }\n{ amountBaht: 2500, level: 'manager อนุมัติ' }"),
  noEnds: text(
    'UnreachableNodeError: Node `finish` is not reachable.\n\nIf you are returning Command objects from your node,\nmake sure you are passing names of potential destination nodes as an "ends" array\ninto ".addNode(..., { ends: ["node1", "node2"] })".\n\n…',
  ),
  twoRoads: text("  start รัน\n  audit รัน\n  finish รัน\n{ value: 11, seen: 'audit' }"),
};
