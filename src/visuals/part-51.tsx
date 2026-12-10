// Part 51's drawings: one expert agent with its own card and instruction (ExpertBox), the tool card
// that wraps a whole expert (WrapCard), and the head whose cards are experts (BossDesk).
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

export type ExpertStep = 'alone' | 'tools' | 'note' | 'nodrawer' | 'nomouth';
export type ExpertMark = 'ask';

/** One expert: the kitchen it loops with, its card (tools), its one instruction (systemPrompt), and the drawer it does not have. */
export function ExpertBox({ step, mark }: { step: ExpertStep; mark?: ExpertMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const asking = mark === 'ask';
  const litCard = step === 'tools';
  const litNote = step === 'note';
  const drawer = step === 'nodrawer';
  const noCard = step === 'nomouth';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 250"
      role="img"
      aria-label="ผู้เชี่ยวชาญกับครัว บัตร tools คำสั่ง systemPrompt และความจำที่เขาไม่มี"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="eb/kitchen" x={150} y={6} w={160} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={28} size={17}>
        ครัว (llm)
      </T>
      <SketchArrow seedKey="eb/loop" x1={230} y1={50} x2={230} y2={86} stroke={MUTED} strokeWidth={1.6} />
      <T x={244} y={68} anchor="start" size={16} fill={MUTED}>
        วนจนจบ
      </T>

      <SketchRect seedKey="eb/worker" x={90} y={88} w={280} h={144} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={108} size={17} weight={600}>
        ผู้เชี่ยวชาญ
      </T>

      <SketchRect
        seedKey="eb/card"
        x={104}
        y={128}
        w={112}
        h={36}
        rounded
        stroke={noCard ? danger : litCard ? accent : INK}
        strokeWidth={litCard || noCard ? 2.6 : 1.6}
        fill={litCard && !noCard ? accent : undefined}
        dashed={noCard}
      />
      <T x={160} y={146} size={16} mono={!noCard} fill={noCard ? danger : INK} weight={litCard ? 600 : undefined}>
        {noCard ? 'ไม่มีบัตร' : 'tools'}
      </T>

      <SketchRect
        seedKey="eb/note"
        x={226}
        y={128}
        w={132}
        h={36}
        rounded
        stroke={litNote ? accent : INK}
        strokeWidth={litNote ? 2.6 : 1.6}
        fill={litNote ? accent : undefined}
      />
      <T x={292} y={146} size={16} mono weight={litNote ? 600 : undefined}>
        systemPrompt
      </T>

      {drawer ? (
        <>
          <SketchRect seedKey="eb/drawer" x={104} y={170} w={150} h={56} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={179} y={184} size={16} mono fill={MUTED}>
            checkpointer
          </T>
          <T x={179} y={212} size={16} fill={danger} weight={600}>
            ไม่มี
          </T>
        </>
      ) : null}

      <SketchArrow
        seedKey="eb/q"
        x1={30}
        y1={152}
        x2={88}
        y2={152}
        stroke={asking ? accent : INK}
        strokeWidth={asking ? 2.4 : 1.6}
      />
      <T x={59} y={132} size={16} fill={asking ? accent : MUTED}>
        คำถาม
      </T>
      <SketchArrow
        seedKey="eb/a"
        x1={372}
        y1={152}
        x2={430}
        y2={152}
        stroke={asking ? accent : INK}
        strokeWidth={asking ? 2.4 : 1.6}
      />
      <T x={401} y={132} size={16} fill={asking ? accent : MUTED}>
        คำตอบ
      </T>
    </svg>
  );
}

export type WrapStep = 'raw' | 'closed' | 'slot' | 'label' | 'toobig';

/** A whole expert wrapped in one tool card: name, description, one question in, one line out — or the state that will not fit. */
export function WrapCard({ step }: { step: WrapStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'raw') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 460 260"
        role="img"
        aria-label="agent ที่ไม่มี name description schema ถูกส่งเข้า tools ไม่ได้"
        fontFamily="var(--rs-font)"
      >
        <SketchRect seedKey="wc/agent" x={10} y={90} w={150} h={110} rounded stroke={INK} strokeWidth={1.8} />
        <T x={85} y={118} size={18} mono weight={600}>
          agent
        </T>
        <T x={85} y={148} size={16} fill={MUTED}>
          วนจนจบ
        </T>

        <SketchRect seedKey="wc/tools" x={290} y={80} w={160} h={140} rounded stroke={INK} strokeWidth={1.6} dashed />
        <T x={370} y={106} size={17} mono weight={600}>
          tools
        </T>
        <SketchRect seedKey="wc/slot1" x={304} y={124} w={132} h={36} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={370} y={142} size={16} fill={MUTED}>
          บัตร
        </T>
        <SketchRect seedKey="wc/slot2" x={304} y={172} w={132} h={36} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={370} y={190} size={16} fill={MUTED}>
          บัตร
        </T>

        <SketchArrow seedKey="wc/no" x1={164} y1={145} x2={286} y2={145} stroke={danger} strokeWidth={1.8} dashed />
        <T x={225} y={145} size={18} fill={danger} weight={700}>
          ✗
        </T>
        <T x={225} y={118} size={16} fill={danger} weight={600}>
          ไม่ใช่บัตร
        </T>
      </svg>
    );
  }

  const tooBig = step === 'toobig';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="บัตร tool ที่ห่อผู้เชี่ยวชาญไว้ข้างใน มีช่องคำถามเดียวและคืนบรรทัดสุดท้าย"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="wc/card"
        x={92}
        y={16}
        w={276}
        h={268}
        rounded
        stroke={tooBig ? danger : INK}
        strokeWidth={tooBig ? 2.4 : 1.8}
      />

      {step === 'label' ? (
        <SketchRect seedKey="wc/head" x={100} y={24} w={260} h={64} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
      ) : null}

      <T x={108} y={44} anchor="start" size={16} mono weight={600}>
        ask_weather_expert
      </T>
      <T x={108} y={72} anchor="start" size={16} fill={MUTED}>
        ถามผู้เชี่ยวชาญด้านอากาศ
      </T>
      <SketchLine seedKey="wc/rule" x1={108} y1={96} x2={352} y2={96} stroke={MUTED} strokeWidth={1.1} />

      <SketchRect seedKey="wc/expert" x={116} y={104} w={228} h={88} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={126} size={17} weight={600}>
        ผู้เชี่ยวชาญ
      </T>
      <T x={230} y={152} size={16} fill={MUTED}>
        วนจนจบ
      </T>

      <SketchRect
        seedKey="wc/return"
        x={116}
        y={206}
        w={228}
        h={38}
        rounded
        stroke={tooBig ? danger : INK}
        strokeWidth={tooBig ? 2.2 : 1.6}
        dashed={tooBig}
      />
      <T x={230} y={225} size={16}>
        คืนบรรทัดสุดท้าย
      </T>

      <SketchRect
        seedKey="wc/question"
        x={12}
        y={130}
        w={64}
        h={36}
        rounded
        stroke={step === 'slot' ? accent : INK}
        strokeWidth={step === 'slot' ? 2.6 : 1.6}
        fill={step === 'slot' ? accent : undefined}
      />
      <T x={44} y={148} size={16} weight={step === 'slot' ? 600 : undefined}>
        คำถาม
      </T>
      <SketchArrow
        seedKey="wc/in"
        x1={78}
        y1={148}
        x2={90}
        y2={148}
        stroke={step === 'slot' ? accent : INK}
        strokeWidth={step === 'slot' ? 2.2 : 1.6}
        head={7}
      />

      {tooBig ? (
        <>
          <SketchArrow seedKey="wc/outbig" x1={346} y1={225} x2={374} y2={225} stroke={danger} strokeWidth={1.8} head={7} />
          <SketchRect seedKey="wc/state" x={376} y={190} w={72} h={66} rounded stroke={danger} strokeWidth={1.8} dashed />
          <T x={412} y={210} size={16} mono fill={danger} weight={600}>
            state
          </T>
          <T x={412} y={236} size={16} fill={danger}>
            3,066
          </T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="wc/out" x1={346} y1={225} x2={378} y2={225} stroke={INK} strokeWidth={1.6} head={7} />
          <SketchRect seedKey="wc/answer" x={380} y={206} w={68} h={38} rounded stroke={INK} strokeWidth={1.6} />
          <T x={414} y={225} size={16}>
            คำตอบ
          </T>
        </>
      )}
    </svg>
  );
}

export type BossStep = 'solo' | 'split' | 'boss' | 'trace' | 'hidden' | 'cost' | 'break';
export type BossMark = 'head';

type Card = { name: string; sub: string; mono: boolean };

/**
 * The head's desk: the head, the shared kitchen, the two expert cards it holds, and the state the head
 * keeps. Every state draws the same boxes in the same places, so the picture never jumps.
 */
export function BossDesk({ step, mark }: { step: BossStep; mark?: BossMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const inbox = step === 'trace' || step === 'hidden';

  const cards: [Card, Card] =
    step === 'solo'
      ? [
          { name: 'calculate', sub: '', mono: true },
          { name: 'get_weather', sub: '', mono: true },
        ]
      : step === 'split'
        ? [
            { name: 'ผู้เชี่ยวชาญ 1', sub: 'บัตร + คำสั่งงาน', mono: false },
            { name: 'ผู้เชี่ยวชาญ 2', sub: 'บัตร + คำสั่งงาน', mono: false },
          ]
        : [
            { name: 'ask_weather_expert', sub: 'ผู้เชี่ยวชาญ', mono: true },
            { name: 'ask_math_expert', sub: 'ผู้เชี่ยวชาญ', mono: true },
          ];

  if (step === 'hidden') {
    cards[0] = { ...cards[0], sub: '4 ใบข้างใน' };
    cards[1] = { ...cards[1], sub: '4 ใบข้างใน' };
  }
  if (step === 'cost') {
    cards[0] = { ...cards[0], sub: 'ครัว 3 เที่ยว' };
    cards[1] = { ...cards[1], sub: 'ครัว 3 เที่ยว' };
  }

  const cost = step === 'cost';
  const headLit = mark === 'head';
  const height = inbox ? 356 : step === 'break' ? 312 : 180;

  const card = (x: number, content: Card) => (
    <g key={x}>
      <SketchRect seedKey={`bd/card/${x}`} x={x} y={86} w={200} h={72} rounded stroke={INK} strokeWidth={1.6} />
      <T x={x + 100} y={content.sub ? 106 : 122} size={16} mono={content.mono} weight={600}>
        {content.name}
      </T>
      {content.sub ? (
        <T x={x + 100} y={136} size={16} fill={cost ? accent : MUTED} weight={cost ? 600 : undefined}>
          {content.sub}
        </T>
      ) : null}
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox={`0 0 460 ${height}`}
      role="img"
      aria-label="หัวหน้า ครัว บัตรผู้เชี่ยวชาญบนโต๊ะ และ state ที่หัวหน้าเห็น"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="bd/actor"
        x={10}
        y={8}
        w={170}
        h={62}
        rounded
        stroke={headLit ? accent : INK}
        strokeWidth={headLit ? 2.6 : 1.6}
        fill={headLit ? accent : undefined}
      />
      <T x={95} y={cost || step === 'solo' ? 28 : 39} size={17} weight={600}>
        {step === 'solo' ? 'พนักงาน' : 'หัวหน้า'}
      </T>
      {cost ? (
        <T x={95} y={56} size={16} fill={accent} weight={600}>
          ครัว 1 เที่ยว
        </T>
      ) : step === 'solo' ? (
        <T x={95} y={56} size={16} mono fill={MUTED}>
          systemPrompt
        </T>
      ) : null}

      <SketchArrow seedKey="bd/to-kitchen" x1={184} y1={39} x2={286} y2={39} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect seedKey="bd/kitchen" x={290} y={8} w={160} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={370} y={35} size={17}>
        ครัว (llm)
      </T>

      {card(10, cards[0])}
      {card(250, cards[1])}

      {inbox ? (
        <>
          <SketchRect seedKey="bd/inbox" x={10} y={190} w={440} h={154} rounded stroke={INK} strokeWidth={1.8} />
          <T x={24} y={206} anchor="start" size={16} fill={MUTED}>
            state ของหัวหน้า
          </T>
          <SketchLine seedKey="bd/rule" x1={24} y1={220} x2={436} y2={220} stroke={MUTED} strokeWidth={1.1} />
          {['human · 47 ตัวอักษร', 'ai · tool_calls 2 ใบ', 'tool · 45 ตัวอักษร', 'tool · 39 ตัวอักษร', 'ai · 201 ตัวอักษร'].map(
            (row, index) => (
              <T key={row} x={26} y={234 + index * 24} anchor="start" size={16}>
                {row}
              </T>
            ),
          )}

          {step === 'trace' ? (
            <>
              <SketchArrow seedKey="bd/back1" x1={110} y1={160} x2={110} y2={186} stroke={MUTED} strokeWidth={1.6} />
              <SketchArrow seedKey="bd/back2" x1={350} y1={160} x2={350} y2={186} stroke={MUTED} strokeWidth={1.6} />
              <T x={230} y={174} size={16} fill={accent} weight={600}>
                คืน 1 บรรทัด
              </T>
            </>
          ) : (
            <>
              <SketchArrow seedKey="bd/back1" x1={110} y1={160} x2={110} y2={186} stroke={danger} strokeWidth={1.6} dashed />
              <SketchArrow seedKey="bd/back2" x1={350} y1={160} x2={350} y2={186} stroke={danger} strokeWidth={1.6} dashed />
              <T x={110} y={174} size={17} fill={danger} weight={700}>
                ✗
              </T>
              <T x={128} y={174} anchor="start" size={16} fill={danger} weight={600}>
                ไม่เห็น
              </T>
            </>
          )}
        </>
      ) : null}

      {step === 'break' ? (
        <>
          <SketchRect seedKey="bd/user" x={150} y={250} w={160} h={50} rounded stroke={MUTED} strokeWidth={1.5} dashed />
          <T x={230} y={275} size={17} fill={MUTED}>
            ผู้ใช้
          </T>
          <SketchArrow seedKey="bd/ask" x1={230} y1={248} x2={230} y2={162} stroke={danger} strokeWidth={1.8} dashed />
          <T x={230} y={205} size={20} fill={danger} weight={700}>
            ✗
          </T>
          <T x={250} y={205} anchor="start" size={16} fill={danger} weight={600}>
            คุยเองไม่ได้
          </T>
        </>
      ) : null}
    </svg>
  );
}
