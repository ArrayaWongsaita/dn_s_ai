// Part 73's drawings: one question is one point in the card index (OneQuery),
// the kitchen writes two or three search slips with the same meaning (RewriteDesk),
// and the piles of three searches are merged by text (MergeDesk).
// Every number is one the lesson and the probes really printed (2026-12-04).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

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

/**
 * One question, one point: the ring is the k = 3 nearest cards.
 * `slip` shows only the question and its point, `ring` adds the three cards,
 * `outside` adds the card that never gets picked.
 */
export function OneQuery({ step }: { step: 'slip' | 'ring' | 'outside' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showRing = step !== 'slip';
  const showOutside = step === 'outside';
  // Four cards, placed by rank on the sketch map (the distances themselves are on the
  // output slides): card 2 is the last one inside the k = 3 ring, card 1 is outside it.
  const card = (id: number, label: string, cx: number, cy: number, colour: string) => (
    <g key={id}>
      <SketchRect
        seedKey={`oq/card/${id}`}
        x={cx - 38}
        y={cy - 16}
        w={76}
        h={32}
        rounded
        stroke={colour}
        strokeWidth={colour === danger ? 2.4 : 1.6}
        fill={colour === accent ? accent : undefined}
      />
      <T x={cx} y={cy} fill={colour === danger ? danger : INK} weight={colour === accent ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบค้นหนึ่งใบกลายเป็นจุดหนึ่งจุดบนแผนที่ความหมาย และวง k = 3 ล้อมการ์ดที่ใกล้ที่สุด"
      fontFamily="var(--rs-font)"
    >
      <T x={73} y={40} fill={MUTED}>ใบค้น</T>
      <SketchRect seedKey="oq/slip" x={14} y={54} w={118} h={62} rounded stroke={INK} strokeWidth={1.7} />
      <T x={73} y={78} weight={600}>WFH</T>
      <T x={73} y={100}>ได้กี่วัน</T>
      <SketchArrow seedKey="oq/a1" x1={73} y1={116} x2={73} y2={124} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="oq/embed" x={14} y={126} w={118} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={73} y={143} mono>embed</T>
      <T x={73} y={161} mono fill={MUTED}>1024</T>
      <SketchArrow seedKey="oq/a2" x1={132} y1={150} x2={262} y2={180} stroke={INK} strokeWidth={1.8} />

      <T x={450} y={28} anchor="end" fill={MUTED}>แผนที่ความหมาย</T>
      {showRing ? (
        <>
          <SketchEllipse seedKey="oq/ring" cx={280} cy={180} w={220} h={220} stroke={accent} strokeWidth={2} dashed />
          <T x={280} y={52} fill={accent} weight={600}>k = 3</T>
        </>
      ) : null}
      <SketchEllipse seedKey="oq/dot" cx={280} cy={180} w={28} h={28} stroke={accent} strokeWidth={2} fill={accent} />
      <T x={280} y={156} fill={MUTED}>จุดคำถาม</T>

      {showRing ? (
        <>
          {card(5, '5 WFH', 280, 116, accent)}
          {card(7, '7 ผสม', 346, 204, INK)}
          {card(2, '2 ลาป่วย', 223, 228, INK)}
        </>
      ) : null}
      {showOutside ? (
        <>
          {card(1, '1 พักร้อน', 120, 238, danger)}
          <T x={120} y={272} fill={danger} weight={600}>ไม่เคยถูกหยิบ</T>
        </>
      ) : null}
    </svg>
  );
}

/**
 * The kitchen turns one search slip into two or three slips with the same meaning.
 * `one` is before the call, `expand` after it, `object` is what `withStructuredOutput`
 * hands back, `drift` is a prompt that did not say "same meaning".
 */
export function RewriteDesk({ step }: { step: 'one' | 'expand' | 'object' | 'drift' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showSlips = step !== 'one';
  const drift = step === 'drift';
  const slips = drift
    ? [
        ['WFH', 'ต่อสัปดาห์?'],
        ['WFH', 'ต่อเดือน?'],
        ['WFH', 'ความคิดเห็น?'],
      ]
    : [
        ['WFH', 'ได้กี่วันบ้าง'],
        ['ทำงานที่บ้าน', 'WFH กี่วัน'],
        ['WFH จำนวน', 'กี่วัน'],
      ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ครัวเขียนใบค้นหนึ่งใบเป็นสามใบที่ความหมายเดิม หรือเบี่ยงเป็นคนละคำถาม"
      fontFamily="var(--rs-font)"
    >
      <T x={76} y={80} fill={MUTED}>ลูกค้า</T>
      <SketchRect seedKey="rd/slip" x={14} y={96} w={124} h={92} rounded stroke={INK} strokeWidth={1.7} />
      <T x={76} y={124} weight={600}>WFH</T>
      <T x={76} y={150}>ได้กี่วัน</T>
      <T x={76} y={176} fill={MUTED}>ใบค้น 1 ใบ</T>

      <SketchArrow seedKey="rd/a1" x1={138} y1={142} x2={176} y2={142} stroke={INK} strokeWidth={1.8} />

      <T x={235} y={80} fill={MUTED}>ครัว (LLM)</T>
      <SketchRect
        seedKey="rd/kitchen"
        x={180}
        y={96}
        w={110}
        h={92}
        rounded
        stroke={drift ? danger : INK}
        strokeWidth={drift ? 2.6 : 1.7}
        fill={drift ? danger : undefined}
      />
      <T x={235} y={124} weight={600}>เขียนใหม่</T>
      <T x={235} y={150} fill={drift ? danger : INK} weight={drift ? 700 : undefined}>
        {drift ? 'เดาเอง' : '2–3 ใบ'}
      </T>

      {showSlips ? (
        <SketchArrow seedKey="rd/a2" x1={290} y1={142} x2={324} y2={142} stroke={drift ? danger : INK} strokeWidth={1.8} />
      ) : null}

      {showSlips ? (
        <>
          {slips.map(([line1, line2], index) => {
            const y = 26 + index * 82;
            const colour = drift ? danger : step === 'object' ? accent : INK;
            return (
              <g key={`rd/out/${index}`}>
                <SketchRect
                  seedKey={`rd/outbox/${index}`}
                  x={326}
                  y={y}
                  w={120}
                  h={60}
                  rounded
                  stroke={colour}
                  strokeWidth={step === 'object' ? 2.2 : 1.7}
                />
                <T x={386} y={y + 21} fill={colour} weight={600}>{line1}</T>
                <T x={386} y={y + 45} fill={colour}>{line2}</T>
              </g>
            );
          })}
          {step === 'object' ? (
            <>
              <SketchRect seedKey="rd/object" x={312} y={16} w={136} h={246} rounded stroke={accent} strokeWidth={2} dashed />
              <T x={380} y={288} fill={accent} weight={600}>object · queries[]</T>
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="rd/empty" x1={290} y1={142} x2={324} y2={142} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchRect seedKey="rd/emptybox" x={326} y={108} w={120} h={64} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={386} y={140} fill={MUTED}>ยังไม่มี</T>
        </>
      )}

      {drift ? (
        <T x={230} y={318} fill={danger} weight={600}>ความหมายเปลี่ยน</T>
      ) : step === 'expand' ? (
        <T x={230} y={318} fill={MUTED}>ความหมายเดิมทุกใบ</T>
      ) : null}
    </svg>
  );
}

/**
 * Three query slips give three piles of three cards; a Map by text keeps the first
 * hit of each card, so nine rows become four cards. `three` is before the searches,
 * `stacks` after them, `map` adds the Map and its four cards.
 */
export function MergeDesk({ step }: { step: 'three' | 'stacks' | 'map' }) {
  const accent = roleColour('accent');
  const stacks = [
    [
      ['5', '0.511'],
      ['7', '0.553'],
      ['2', '0.614'],
    ],
    [
      ['5', '0.480'],
      ['7', '0.548'],
      ['2', '0.625'],
    ],
    [
      ['5', '0.478'],
      ['7', '0.524'],
      ['1', '0.609'],
    ],
  ];
  const showStacks = step !== 'three';
  const showMap = step === 'map';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="สามใบค้นให้สามกอง การ์ดซ้ำถูก Map by text รวมเป็นกองเดียว"
      fontFamily="var(--rs-font)"
    >
      {[0, 1, 2].map((index) => {
        const x = 10 + index * 154;
        return (
          <g key={`md/q/${index}`}>
            <SketchRect seedKey={`md/qbox/${index}`} x={x} y={6} w={132} h={58} rounded stroke={INK} strokeWidth={1.6} />
            <T x={x + 66} y={24} weight={600}>{['WFH', 'ทำงานที่บ้าน', 'WFH'][index]}</T>
            <T x={x + 66} y={50}>{['ได้กี่วันบ้าง', 'WFH กี่วัน', 'จำนวนวัน'][index]}</T>
          </g>
        );
      })}

      {showStacks
        ? [0, 1, 2].map((index) => {
            const x = 10 + index * 154;
            return (
              <g key={`md/s/${index}`}>
                <SketchRect seedKey={`md/stack/${index}`} x={x} y={74} w={132} h={110} rounded stroke={INK} strokeWidth={1.5} fill={undefined} />
                <T x={x + 66} y={90} fill={MUTED}>{`กอง ${index + 1}`}</T>
                {stacks[index]!.map(([id, distance], row) => {
                  const hot = step === 'stacks' && (id === '5' || id === '7');
                  return (
                    <T
                      key={`md/s/${index}/${row}`}
                      x={x + 66}
                      y={116 + row * 24}
                      mono
                      fill={hot ? accent : INK}
                      weight={hot ? 700 : undefined}
                    >
                      {id} · {distance}
                    </T>
                  );
                })}
              </g>
            );
          })
        : [0, 1, 2].map((index) => {
            const x = 10 + index * 154;
            return (
              <g key={`md/empty/${index}`}>
                <SketchRect seedKey={`md/stack/${index}`} x={x} y={74} w={132} h={110} rounded stroke={MUTED} strokeWidth={1.4} dashed />
                <T x={x + 66} y={90} fill={MUTED}>{`กอง ${index + 1}`}</T>
              </g>
            );
          })}

      {showMap ? (
        <>
          {[0, 1, 2].map((index) => {
            const x = 10 + index * 154 + 66;
            const toX = index === 0 ? 130 : index === 2 ? 330 : 230;
            return <SketchArrow key={`md/a/${index}`} seedKey={`md/a/${index}`} x1={x} y1={184} x2={toX} y2={202} stroke={INK} strokeWidth={1.6} />;
          })}
          <SketchRect seedKey="md/map" x={60} y={204} w={340} h={56} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={230} y={220} mono fill={INK} weight={600}>Map by text</T>
          <T x={230} y={246} mono fill={INK} weight={600}>5 · 7 · 2 · 1</T>
        </>
      ) : null}
    </svg>
  );
}
