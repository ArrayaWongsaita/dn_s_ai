// Part 13's drawings, all in the restaurant of Parts 6 and 8:
// Relay (the LangChain waiter carries the kitchen's spoons to the bowl) and
// Chunk (one AIMessageChunk as a card of four fields, or a strip of three chunks).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Box({ seed, x, y, w, h, label, tone = 'plain', mono = false, dashed = false, size = 17 }: { seed: string; x: number; y: number; w: number; h: number; label: ReactNode; tone?: 'plain' | 'lit' | 'wrong' | 'ghost'; mono?: boolean; dashed?: boolean; size?: number }) {
  const stroke = tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={tone === 'lit' || tone === 'wrong' ? 2.8 : 1.6} fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined} dashed={dashed || tone === 'ghost'} />
      {typeof label === 'string' ? (
        <T x={x + w / 2} y={y + h / 2} mono={mono} size={size} fill={tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}>
          {label}
        </T>
      ) : (
        label
      )}
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Relay: our code calls the waiter; the waiter takes spoons from the kitchen pass and carries them
// to the bowl. `both` sets invoke beside stream, `open` marks the call or the loop, `limit` is where
// the restaurant stops matching.

export type RelayStep = 'both' | 'stream' | 'open' | 'limit';
export type RelayMark = 'call' | 'loop';
export type RelaySide = 'stream' | 'invoke';

const SPOONS = [
  { text: 'มีชาย', y: 92 },
  { text: 'ไปหา', y: 132 },
  { text: 'หมอ', y: 172 },
];

export function Relay({ step, highlight, danger, mark }: { step: RelayStep; highlight?: RelayMark; danger?: boolean; mark?: RelaySide }) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');

  if (step === 'both') {
    const row = (y: number, streaming: boolean) => {
      const lit = mark === (streaming ? 'stream' : 'invoke');
      const back = lit ? accent : MUTED;
      return (
        <g>
          <Box seed={`rl/b/code/${y}`} x={8} y={y} w={96} h={52} label="โค้ดเรา" />
          <Box seed={`rl/b/waiter/${y}`} x={176} y={y} w={116} h={52} label="LangChain" />
          <Box seed={`rl/b/kitchen/${y}`} x={376} y={y} w={96} h={52} label="ครัว" />
          <SketchArrow seedKey={`rl/b/a1/${y}`} x1={106} y1={y + 26} x2={172} y2={y + 26} stroke={MUTED} strokeWidth={1.8} />
          <SketchArrow seedKey={`rl/b/a2/${y}`} x1={294} y1={y + 26} x2={372} y2={y + 26} stroke={MUTED} strokeWidth={1.8} />
          <SketchLine seedKey={`rl/b/back/${y}`} x1={234} y1={y + 52} x2={234} y2={y + 78} stroke={back} strokeWidth={lit ? 2 : 1.6} dashed={!streaming} />
          <SketchArrow seedKey={`rl/b/ret/${y}`} x1={234} y1={y + 78} x2={124} y2={y + 78} stroke={back} strokeWidth={lit ? 2.2 : 1.6} dashed={!streaming} />
          <SketchRect
            seedKey={`rl/b/result/${y}`}
            x={8}
            y={y + 56}
            w={116}
            h={60}
            rounded
            stroke={lit ? accent : INK}
            strokeWidth={lit ? 2.4 : 1.6}
            fill={lit ? accent : undefined}
            dashed={!streaming}
          />
          <T x={66} y={y + 74} mono={!streaming} weight={600}>
            {streaming ? 'ก้อน' : 'AIMessage'}
          </T>
          <T x={66} y={y + 102} size={17} fill={streaming ? INK : MUTED}>
            {streaming ? 'มาเรื่อย ๆ' : 'ตอนจบ'}
          </T>
        </g>
      );
    };
    return (
      <Svg w={480} h={340} label="invoke รอ AIMessage ตอนจบ กับ stream ที่ได้ก้อนมาเรื่อย ๆ ผ่านพนักงาน LangChain">
        <T x={8} y={22} anchor="start" fill={mark === 'invoke' ? accent : MUTED} weight={600}>invoke</T>
        {row(36, false)}
        <T x={8} y={176} anchor="start" fill={mark === 'stream' ? accent : MUTED} weight={600}>stream</T>
        {row(190, true)}
      </Svg>
    );
  }

  const kitchen = { x: 8, y: 74, w: 148, h: 168 };
  const bowl = { cx: 406, cy: 252 };

  return (
    <Svg w={480} h={330} label="ครัวส่งช้อนให้พนักงาน LangChain แล้วพนักงานยกมาลงชามคำตอบ">
      {/* our code calls the waiter */}
      <SketchRect seedKey="rl/code" x={176} y={8} w={112} h={50} rounded stroke={highlight === 'call' ? accent : INK} strokeWidth={highlight === 'call' ? 2.8 : 1.6} fill={highlight === 'call' ? accent : undefined} />
      <T x={232} y={33} weight={highlight === 'call' ? 600 : undefined}>โค้ดเรา</T>
      <SketchArrow seedKey="rl/call" x1={232} y1={58} x2={232} y2={78} stroke={highlight === 'call' ? accent : INK} strokeWidth={highlight === 'call' ? 2.6 : 1.6} />
      {highlight === 'call' ? <T x={246} y={70} anchor="start" mono fill={accent} weight={600}>await</T> : null}

      {/* kitchen pass */}
      <SketchRect seedKey="rl/kitchen" x={kitchen.x} y={kitchen.y} w={kitchen.w} h={kitchen.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={82} y={98} weight={700}>ครัว</T>
      <SketchRect seedKey="rl/pass" x={20} y={120} w={124} h={72} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={82} y={206} size={17} fill={MUTED}>หน้าต่างครัว</T>
      <SketchLine seedKey="rl/counter" x1={8} y1={224} x2={156} y2={224} stroke={INK} strokeWidth={1.6} />

      {/* the waiter */}
      <SketchRect seedKey="rl/waiter" x={176} y={78} w={112} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <T x={232} y={106} weight={600}>LangChain</T>
      <T x={232} y={134} fill={MUTED}>พนักงาน</T>
      <SketchArrow seedKey="rl/pickup" x1={158} y1={150} x2={173} y2={150} stroke={MUTED} strokeWidth={1.6} />

      {/* spoons on their way, the array of a mistaken loop, or one chunk and the last receipt */}
      {danger ? (
        <>
          <SketchRect seedKey="rl/array" x={296} y={92} w={62} h={110} rounded stroke={dangerColour} strokeWidth={2.6} dashed />
          <T x={327} y={108} mono fill={dangerColour} weight={600}>[ … ]</T>
          <SketchLine seedKey="rl/x1" x1={314} y1={146} x2={340} y2={172} stroke={dangerColour} strokeWidth={2.8} />
          <SketchLine seedKey="rl/x2" x1={340} y1={146} x2={314} y2={172} stroke={dangerColour} strokeWidth={2.8} />
          <T x={340} y={68} mono fill={dangerColour} weight={600}>for … of</T>
        </>
      ) : step === 'limit' ? (
        <>
          <Box seed="rl/words" x={290} y={92} w={124} h={32} label="เป็นไข่ครับ" />
          <T x={290} y={74} anchor="start" fill={MUTED}>1 ก้อน</T>
          <SketchRect seedKey="rl/last" x={290} y={140} w={88} h={32} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchRect seedKey="rl/receipt" x={386} y={140} w={66} h={32} rounded stroke={roleColour('primary')} strokeWidth={2.2} />
          <T x={419} y={157} mono fill={roleColour('primary')} weight={600}>usage</T>
          <T x={290} y={190} anchor="start" fill={MUTED}>ก้อนสุดท้าย</T>
        </>
      ) : (
        <>
          {step === 'stream' ? <T x={327} y={76} fill={MUTED}>ก้อน</T> : null}
          {SPOONS.map((spoon, index) => (
            <g key={spoon.text}>
              <SketchRect seedKey={`rl/sp/${index}`} x={296} y={spoon.y} w={62} h={30} rounded stroke={INK} strokeWidth={1.4} />
              <T x={327} y={spoon.y + 15}>{spoon.text}</T>
            </g>
          ))}
          {highlight === 'loop' ? (
            <>
              <SketchRect seedKey="rl/brace" x={292} y={84} w={72} h={126} rounded stroke={accent} strokeWidth={2.4} dashed />
              <T x={328} y={68} mono fill={accent} weight={600}>for await</T>
            </>
          ) : null}
        </>
      )}

      {/* the bowl keeps the text */}
      {step !== 'limit' && !danger ? <SketchArrow seedKey="rl/to-bowl" x1={358} y1={190} x2={382} y2={232} stroke={MUTED} strokeWidth={1.6} /> : null}
      <SketchEllipse seedKey="rl/rim" cx={bowl.cx} cy={bowl.cy} w={126} h={28} stroke={INK} strokeWidth={1.8} />
      <SketchPath seedKey="rl/body" d={`M${bowl.cx - 63},${bowl.cy} Q${bowl.cx},${bowl.cy + 52} ${bowl.cx + 63},${bowl.cy}`} stroke={INK} strokeWidth={1.8} />
      <T x={bowl.cx} y={310}>ชามคำตอบ</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Chunk: one AIMessageChunk as a card of four fields. `strip` shows three real chunks of a run,
// `count` compares the number of chunks with the number of tokens, `wrong` is the `choices`
// a Part 6 reader looks for and will not find, and `skip` is the receipt a `continue` jumps over.

export type ChunkStep = 'text' | 'source' | 'count' | 'strip' | 'empty' | 'reasoning' | 'usage' | 'wrong' | 'skip';
export type ChunkMark = 'text' | 'source' | 'reasoning' | 'usage';

const CARD = { x: 18, y: 10, w: 444, h: 310 };

export function Chunk({ step, highlight }: { step: ChunkStep; highlight?: ChunkMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const muted = MUTED;

  if (step === 'count') {
    const boxes = [
      { x: 24, w: 44 },
      { x: 76, w: 44 },
      { x: 128, w: 70 },
      { x: 206, w: 44 },
      { x: 258, w: 44 },
      { x: 310, w: 44 },
    ];
    return (
      <Svg w={480} h={330} label="120 ก้อนที่ได้จากสตรีม มี 21 ก้อนที่มีข้อความ เทียบกับ 273 token ที่ได้กลับ">
        <T x={24} y={28} anchor="start" weight={600}>120 ก้อนที่ได้จากสตรีม</T>
        {boxes.map((box, index) => {
          const lit = index === 2;
          return (
            <g key={box.x}>
              <SketchRect seedKey={`ck/c/${index}`} x={box.x} y={48} w={box.w} h={34} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.6 : 1.4} dashed={!lit} fill={lit ? accent : undefined} />
              {lit ? <T x={box.x + box.w / 2} y={65}>มีชาย</T> : null}
            </g>
          );
        })}
        <T x={366} y={65} fill={muted}>…</T>
        <T x={24} y={106} anchor="start" fill={muted}>99 ก้อน text ว่าง · 21 ก้อนมี text</T>

        <T x={24} y={144} anchor="start" weight={600}>token ของทั้งครั้ง</T>
        <SketchRect seedKey="ck/bar" x={24} y={164} w={432} h={34} rounded stroke={INK} strokeWidth={1.6} fill={primary} />
        <T x={240} y={181} mono>output_tokens 273 · reasoning 213</T>

        <T x={24} y={238} anchor="start" weight={600}>1 ก้อน ≠ 1 คำ ≠ 1 token</T>
      </Svg>
    );
  }

  if (step === 'strip') {
    const cards = [
      { x: 20, title: 'ก้อน 1', value: '""', thought: false },
      { x: 172, title: 'ก้อน 2', value: '""', thought: true },
      { x: 324, title: 'ก้อน 98', value: '"มีชาย"', thought: false },
    ];
    return (
      <Svg w={480} h={330} label="สามก้อนจากสตรีมเดียวกัน: ก้อน 1 ว่าง ก้อน 2 มีความคิด ก้อน 98 มีข้อความ">
        {cards.map((card, index) => (
          <g key={card.title}>
            <T x={card.x + 68} y={70} weight={600}>{card.title}</T>
            <SketchRect seedKey={`ck/s/card/${index}`} x={card.x} y={86} w={136} h={150} rounded stroke={INK} strokeWidth={1.6} />
            <T x={card.x + 68} y={108} mono fill={muted}>text</T>
            <T x={card.x + 68} y={136} mono size={18} weight={card.value === '""' ? undefined : 600} fill={card.value === '""' ? muted : INK}>{card.value}</T>
            <SketchLine seedKey={`ck/s/rule/${index}`} x1={card.x + 12} y1={158} x2={card.x + 124} y2={158} stroke={MUTED} strokeWidth={1} />
            <T x={card.x + 68} y={176} mono fill={card.thought ? INK : muted} weight={card.thought ? 600 : undefined}>kwargs</T>
            <T x={card.x + 68} y={204} mono fill={card.thought ? accent : muted} weight={card.thought ? 600 : undefined}>{card.thought ? 'reasoning' : '{}'}</T>
          </g>
        ))}
      </Svg>
    );
  }

  if (step === 'skip') {
    return (
      <Svg w={480} h={300} label="ก้อนใบเสร็จถูก continue ข้ามก่อนอ่าน usage">
        <SketchRect seedKey="ck/k/card" x={20} y={20} w={300} h={240} rounded stroke={INK} strokeWidth={1.8} />
        <T x={34} y={44} anchor="start" mono weight={700}>AIMessageChunk</T>

        <SketchRect seedKey="ck/k/text" x={34} y={62} w={120} h={48} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={46} y={80} anchor="start" mono fill={muted}>text</T>
        <T x={94} y={98} mono fill={muted}>""</T>

        <SketchRect seedKey="ck/k/usage" x={34} y={150} w={250} h={64} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
        <T x={46} y={170} anchor="start" mono weight={600}>usage_metadata</T>
        <T x={159} y={196} mono weight={600}>input 42 · output 273</T>

        <SketchLine seedKey="ck/k/path" x1={154} y1={86} x2={360} y2={86} stroke={danger} strokeWidth={2.2} dashed />
        <SketchArrow seedKey="ck/k/down" x1={360} y1={86} x2={360} y2={250} stroke={danger} strokeWidth={2.2} />
        <T x={372} y={70} anchor="start" mono fill={danger} weight={600}>continue</T>
      </Svg>
    );
  }

  const empty = step === 'empty' || step === 'reasoning' || step === 'usage';
  const textLit = highlight === 'text';
  const sourceLit = step === 'source';
  const reasoningLit = step === 'reasoning' || highlight === 'reasoning';
  const usageLit = step === 'usage' || highlight === 'usage';
  const wrong = step === 'wrong';

  return (
    <Svg w={480} h={330} label="หนึ่งก้อน AIMessageChunk กับการ์ดสี่ช่อง: text, content, additional_kwargs, usage_metadata">
      <SketchRect seedKey="ck/card" x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={32} anchor="start" mono weight={700}>AIMessageChunk</T>

      {/* a `choices` field that a Part 6 reader expects and this card does not have */}
      {wrong ? (
        <>
          <SketchRect seedKey="ck/choices" x={300} y={14} w={146} h={28} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={392} y={28} mono fill={danger} weight={700}>choices</T>
          <SketchLine seedKey="ck/wx1" x1={310} y1={18} x2={324} y2={38} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="ck/wx2" x1={324} y1={18} x2={310} y2={38} stroke={danger} strokeWidth={2.6} />
        </>
      ) : null}

      {/* text */}
      <SketchRect seedKey="ck/text" x={32} y={46} w={170} h={80} rounded stroke={textLit || sourceLit ? accent : INK} strokeWidth={textLit || sourceLit ? 2.8 : 1.6} fill={textLit ? accent : undefined} dashed={empty} />
      <T x={44} y={66} anchor="start" mono weight={600}>text</T>
      <T x={117} y={102} mono size={18} weight={textLit || sourceLit ? 700 : undefined} fill={empty ? muted : INK}>{empty ? '""' : '"มีชาย"'}</T>

      {/* content */}
      <SketchRect seedKey="ck/content" x={246} y={46} w={200} h={80} rounded stroke={sourceLit ? accent : INK} strokeWidth={sourceLit ? 2.8 : 1.6} fill={sourceLit ? accent : undefined} />
      <T x={258} y={66} anchor="start" mono weight={600}>content</T>
      <T x={346} y={102} mono size={sourceLit ? 17 : 18} fill={empty ? muted : INK}>{sourceLit ? '[{type:"text"}]' : empty ? '""' : '"มีชาย"'}</T>
      {sourceLit ? <SketchArrow seedKey="ck/give" x1={244} y1={86} x2={206} y2={86} stroke={accent} strokeWidth={3} /> : null}

      {/* additional_kwargs */}
      <SketchRect seedKey="ck/kwargs" x={32} y={140} w={414} h={76} rounded stroke={reasoningLit ? accent : INK} strokeWidth={reasoningLit ? 2.8 : 1.6} fill={reasoningLit ? accent : undefined} />
      <T x={44} y={160} anchor="start" mono weight={600}>additional_kwargs</T>
      <T x={239} y={192} mono size={reasoningLit ? 17 : 18} fill={reasoningLit ? INK : muted} weight={reasoningLit ? 600 : undefined}>
        {reasoningLit ? '{ reasoning_content: "We" }' : '{}'}
      </T>

      {/* usage_metadata */}
      <SketchRect seedKey="ck/usage" x={32} y={228} w={414} h={78} rounded stroke={usageLit ? accent : INK} strokeWidth={usageLit ? 2.8 : 1.6} fill={usageLit ? accent : undefined} />
      <T x={44} y={244} anchor="start" mono weight={600}>usage_metadata</T>
      {usageLit ? (
        <>
          <T x={239} y={270} mono fill={INK} weight={600}>input_tokens 42 · output_tokens 273</T>
          <T x={239} y={296} mono fill={INK} weight={600}>total_tokens 315 · reasoning 213</T>
        </>
      ) : (
        <T x={239} y={284} mono size={18} fill={muted}>undefined</T>
      )}
    </Svg>
  );
}
