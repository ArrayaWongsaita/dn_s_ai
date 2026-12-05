// Part 51's drawings: one worker with his own card and his own instructions (ExpertBox), and the
// head whose cards are whole workers (BossDesk: cards on the desk, the shared kitchen, the inbox).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  mono?: boolean;
}) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

export type BossStep = 'solo' | 'split' | 'wrap' | 'boss' | 'trace' | 'hidden' | 'cost' | 'break';
export type BossMark = 'tray' | 'window' | 'slip' | 'card' | 'toobig' | 'nocard' | 'left';

const CARD = { y: 78, h: 72, w: 200 };
const CARD1_X = 10;
const CARD2_X = 250;
const INBOX = { x: 10, y: 186, w: 440, h: 146 };

/**
 * The desk: the worker on the left, the kitchen it talks to on the right, the cards it holds below,
 * and — once the head has cards that are whole workers — the box of notes the head keeps.
 */
export function BossDesk({ step, mark }: { step: BossStep; mark?: BossMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const inboxShown = step === 'trace' || step === 'hidden' || step === 'cost';
  const head = step !== 'solo';
  const height = inboxShown ? 340 : step === 'break' ? 250 : 200;

  const plain = step === 'solo';
  const specialists = step === 'split';

  const first = plain
    ? { name: 'calculate', sub: '' }
    : specialists
      ? { name: 'พนักงาน 1', sub: 'บัตร + คำสั่งงาน' }
      : { name: 'ask_weather_expert', sub: mark === 'card' ? 'name · description' : 'ช่องเดียว' };
  const second = plain
    ? { name: 'get_weather', sub: '' }
    : specialists
      ? { name: 'พนักงาน 2', sub: 'บัตร + คำสั่งงาน' }
      : step === 'wrap'
        ? { name: 'ผู้เชี่ยวชาญ', sub: 'วนจนจบ' }
        : { name: 'ask_math_expert', sub: 'ผู้เชี่ยวชาญ' };

  if (mark === 'nocard') {
    first.name = 'agent';
    first.sub = 'ไม่ใช่บัตร';
    second.name = 'agent';
    second.sub = 'ไม่ใช่บัตร';
  }
  if (step === 'hidden') {
    first.sub = 'ผู้เชี่ยวชาญ 4 ใบ';
    second.sub = 'ผู้เชี่ยวชาญ 4 ใบ';
  }
  if (step === 'break') {
    first.sub = 'ไม่จำงานเก่า';
    second.sub = 'ไม่จำงานเก่า';
  }

  const card = (x: number, content: { name: string; sub: string }, lit: boolean, wrong: boolean) => (
    <g key={x}>
      <SketchRect
        seedKey={`bd/card/${x}`}
        x={x}
        y={CARD.y}
        w={CARD.w}
        h={CARD.h}
        rounded
        stroke={wrong ? danger : lit ? accent : INK}
        strokeWidth={lit || wrong ? 2.6 : 1.6}
        fill={lit ? accent : undefined}
        dashed={wrong}
      />
      <T x={x + CARD.w / 2} y={CARD.y + 20} size={16} mono weight={600} fill={wrong ? danger : INK}>
        {content.name}
      </T>
      {content.sub ? (
        <T x={x + CARD.w / 2} y={CARD.y + 58} size={16} fill={wrong || lit ? accent : MUTED}>
          {content.sub}
        </T>
      ) : null}
      {wrong ? (
        <T x={x + CARD.w - 20} y={CARD.y + 20} size={17} fill={danger} weight={700}>
          ✗
        </T>
      ) : null}
    </g>
  );

  const chips = ['human', 'ai + ใบเบิก 2 ใบ', 'tool 45 · tool 39', 'ai คำตอบ'];

  return (
    <svg
      className="rs-figure"
      viewBox={`0 0 460 ${height}`}
      role="img"
      aria-label="โต๊ะของหัวหน้า บัตรบนโต๊ะ ครัว และกล่องข้อความ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="bd/actor"
        x={10}
        y={8}
        w={170}
        h={46}
        rounded
        stroke={mark === 'left' ? accent : INK}
        strokeWidth={mark === 'left' ? 2.6 : 1.6}
        fill={mark === 'left' ? accent : undefined}
      />
      <T x={95} y={31} size={17} weight={600}>
        {head ? 'หัวหน้า' : 'พนักงาน'}
      </T>
      <SketchArrow seedKey="bd/to-kitchen" x1={184} y1={31} x2={286} y2={31} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect seedKey="bd/kitchen" x={290} y={8} w={160} h={46} rounded stroke={INK} strokeWidth={1.6} />
      <T x={370} y={31} size={17}>
        ครัว (llm)
      </T>

      {card(CARD1_X, first, mark === 'window' || mark === 'slip' || mark === 'card' || mark === 'tray', mark === 'nocard')}
      {card(CARD2_X, second, false, mark === 'nocard')}

      {step === 'wrap' ? (
        <>
          <SketchArrow seedKey="bd/in" x1={214} y1={100} x2={246} y2={100} stroke={accent} strokeWidth={2.2} head={9} />
          <SketchArrow seedKey="bd/out" x1={246} y1={124} x2={214} y2={124} stroke={accent} strokeWidth={2.2} head={9} />
        </>
      ) : null}

      {mark === 'slip' ? (
        <T x={CARD1_X + CARD.w / 2} y={CARD.y + CARD.h + 20} size={16} fill={accent} mono>
          question
        </T>
      ) : null}

      {mark === 'toobig' ? (
        <>
          <SketchRect seedKey="bd/big" x={10} y={158} w={440} h={24} rounded stroke={danger} strokeWidth={1.8} dashed />
          <T x={230} y={170} size={16} mono fill={danger}>
            {'{"messages":[ … 3,066 ตัวอักษร'}
          </T>
        </>
      ) : null}

      {inboxShown ? (
        <>
          <SketchRect seedKey="bd/inbox" x={INBOX.x} y={INBOX.y} w={INBOX.w} h={INBOX.h} rounded stroke={INK} strokeWidth={1.8} />
          <T x={INBOX.x + 14} y={INBOX.y + 16} anchor="start" size={16} fill={MUTED}>
            กล่องของหัวหน้า
          </T>
          <SketchLine seedKey="bd/rule" x1={INBOX.x + 14} y1={INBOX.y + 32} x2={INBOX.x + INBOX.w - 14} y2={INBOX.y + 32} stroke={MUTED} strokeWidth={1.1} />
          {chips.map((chip, index) => (
            <T key={chip} x={INBOX.x + 16} y={INBOX.y + 44 + index * 26} anchor="start" size={16} mono>
              {chip}
            </T>
          ))}
        </>
      ) : null}

      {/* the two cards' results land in the head's box */}
      {step === 'trace' ? (
        <>
          <SketchArrow seedKey="bd/back1" x1={110} y1={152} x2={110} y2={176} stroke={MUTED} strokeWidth={1.6} />
          <SketchArrow seedKey="bd/back2" x1={350} y1={152} x2={350} y2={176} stroke={MUTED} strokeWidth={1.6} />
        </>
      ) : null}

      {/* the worker's own talk never reaches the head's box */}
      {step === 'hidden' ? (
        <>
          <SketchArrow seedKey="bd/back1" x1={110} y1={152} x2={110} y2={176} stroke={danger} strokeWidth={1.6} dashed />
          <T x={110} y={165} size={17} fill={danger} weight={700}>
            ✗
          </T>
          <T x={128} y={165} anchor="start" size={16} fill={danger}>
            ไม่เห็น
          </T>
        </>
      ) : null}

      {step === 'cost' ? (
        <>
          <T x={110} y={175} size={16} fill={accent} weight={600}>
            ครัว 3 เที่ยว
          </T>
          <T x={350} y={175} size={16} fill={accent} weight={600}>
            ครัว 3 เที่ยว
          </T>
        </>
      ) : null}

      {step === 'break' ? (
        <>
          <SketchRect seedKey="bd/user" x={130} y={190} w={200} h={44} rounded stroke={MUTED} strokeWidth={1.5} dashed />
          <T x={230} y={212} size={17} fill={MUTED}>
            ผู้ใช้
          </T>
          <SketchArrow seedKey="bd/ask" x1={230} y1={186} x2={230} y2={154} stroke={danger} strokeWidth={1.6} dashed />
          <T x={230} y={170} size={18} fill={danger} weight={700}>
            ✗
          </T>
          <T x={258} y={170} anchor="start" size={16} fill={danger}>
            คุยเองไม่ได้
          </T>
        </>
      ) : null}
    </svg>
  );
}

export type ExpertStep = 'alone' | 'tools' | 'note' | 'nodrawer' | 'nomouth';
export type ExpertMark = 'ask';

/** One worker: his card, his one instruction, the kitchen he loops with — and the drawer he does not have. */
export function ExpertBox({ step, mark }: { step: ExpertStep; mark?: ExpertMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const asking = mark === 'ask';
  const tools = step === 'tools' || step === 'nomouth';
  const note = step === 'note';
  const drawer = step === 'nodrawer';
  const noCard = step === 'nomouth';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 240"
      role="img"
      aria-label="ผู้เชี่ยวชาญกับบัตรของเขา คำสั่งงาน และลิ้นชักที่เขาไม่มี"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="eb/kitchen" x={170} y={6} w={200} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={270} y={28} size={17}>
        ครัว (llm)
      </T>
      <SketchArrow seedKey="eb/loop" x1={270} y1={50} x2={270} y2={84} stroke={MUTED} strokeWidth={1.6} />
      <T x={284} y={67} anchor="start" size={16} fill={MUTED}>
        วนจนจบ
      </T>

      <SketchRect seedKey="eb/worker" x={106} y={88} w={250} h={124} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={106} size={17} weight={600}>
        ผู้เชี่ยวชาญ
      </T>

      <SketchRect
        seedKey="eb/card"
        x={120}
        y={128}
        w={102}
        h={34}
        rounded
        stroke={noCard ? danger : tools || asking ? accent : INK}
        strokeWidth={tools || asking ? 2.6 : 1.6}
        fill={tools && !noCard ? accent : undefined}
        dashed={noCard}
      />
      <T x={171} y={145} size={16} fill={noCard ? danger : INK} mono={!noCard}>
        {noCard ? 'ไม่มีบัตร' : 'บัตร'}
      </T>

      <SketchRect
        seedKey="eb/note"
        x={240}
        y={128}
        w={102}
        h={34}
        rounded
        stroke={note ? accent : INK}
        strokeWidth={note ? 2.6 : 1.6}
        fill={note ? accent : undefined}
      />
      <T x={291} y={145} size={16}>
        คำสั่งงาน
      </T>

      {drawer ? (
        <>
          <SketchRect seedKey="eb/drawer" x={120} y={170} w={102} h={34} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={171} y={187} size={16} fill={MUTED}>
            ลิ้นชัก
          </T>
          <T x={238} y={187} size={17} fill={danger} weight={700}>
            ✗
          </T>
          <T x={256} y={187} anchor="start" size={16} fill={danger}>
            ไม่มี
          </T>
        </>
      ) : null}

      <SketchArrow seedKey="eb/q" x1={36} y1={146} x2={104} y2={146} stroke={asking ? accent : INK} strokeWidth={asking ? 2.4 : 1.6} />
      <T x={70} y={126} size={16} fill={asking ? accent : MUTED}>
        คำถาม
      </T>
      <SketchArrow seedKey="eb/a" x1={356} y1={146} x2={424} y2={146} stroke={asking ? accent : INK} strokeWidth={asking ? 2.4 : 1.6} />
      <T x={390} y={126} size={16} fill={asking ? accent : MUTED}>
        คำตอบ
      </T>
    </svg>
  );
}

/** Steps stacked top to bottom, each joined to the next by an arrow down. */
export function BossFlow({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 340;
  const BOX = 44;
  const GAP = 22;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((label, index) => {
        const y = 8 + index * (BOX + GAP);
        const lit = index === (highlight ?? -1);
        return (
          <g key={label}>
            <SketchRect seedKey={`bf/${index}`} x={26} y={y} w={W - 52} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} />
            <T x={W / 2} y={y + BOX / 2} size={16} weight={lit ? 600 : undefined} fill={lit ? accent : INK}>
              {label}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`bf/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
