// Part 73's drawings: one question is one point in the card index (OneQuery),
// the kitchen writes two or three search slips with the same meaning (RewriteDesk),
// and the three result piles are merged into one by text (MergeDesk).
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

function Badge({ x, y, n, colour }: { x: number; y: number; n: string; colour: string }) {
  return (
    <g>
      <SketchEllipse seedKey={`p73/badge/${x}/${y}`} cx={x} cy={y} w={24} h={24} stroke={colour} strokeWidth={1.8} fill={colour} />
      <T x={x} y={y} size={16} weight={700} fill={INK}>
        {n}
      </T>
    </g>
  );
}

/** One question, one point: the ring is the k = 3 nearest cards; card 1 sits just outside. */
export function OneQuery({ step }: { step: 'now' | 'short' | 'point' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showRing = step !== 'now';
  const showOutside = step !== 'now';
  const lit = step === 'point';
  // Four cards, placed by rank on the sketch map (the distances themselves are on the
  // output slides): card 2 is the last one inside the k = 3 ring, card 1 is outside it.
  const card = (id: number, label: string, radius: number, angleDeg: number, colour: string) => {
    const angle = (angleDeg * Math.PI) / 180;
    const cx = 280 + radius * Math.cos(angle);
    const cy = 180 + radius * Math.sin(angle);
    return (
      <g key={id}>
        <SketchRect
          seedKey={`oq/card/${id}`}
          x={cx - 38}
          y={cy - 16}
          w={76}
          h={32}
          rounded
          stroke={colour}
          strokeWidth={colour === danger ? 2.6 : 1.6}
          fill={colour === accent ? accent : undefined}
        />
        <T x={cx} y={cy} fill={colour === danger ? danger : INK} weight={colour === accent ? 600 : undefined}>
          {label}
        </T>
      </g>
    );
  };
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบค้นหนึ่งใบกลายเป็นจุดหนึ่งจุดบนแผนที่ความหมาย และวง k=3 ล้อมการ์ดที่ใกล้ที่สุด"
      fontFamily="var(--rs-font)"
    >
      <T x={73} y={40} fill={MUTED}>ใบค้น</T>
      <SketchRect seedKey="oq/slip" x={14} y={54} w={118} h={62} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.7} />
      <T x={73} y={78} weight={600}>WFH</T>
      <T x={73} y={100}>ได้กี่วัน</T>
      <SketchArrow seedKey="oq/a1" x1={73} y1={116} x2={73} y2={124} stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} />
      <SketchRect seedKey="oq/embed" x={14} y={126} w={118} h={44} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} />
      <T x={73} y={143} mono>embed</T>
      <T x={73} y={161} mono fill={MUTED}>1024</T>
      <SketchArrow seedKey="oq/a2" x1={132} y1={150} x2={264} y2={180} stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} />

      <T x={450} y={28} anchor="end" fill={MUTED}>แผนที่ความหมาย</T>
      {showRing ? (
        <>
          <SketchEllipse seedKey="oq/ring" cx={280} cy={180} w={220} h={220} stroke={accent} strokeWidth={2} dashed />
          <T x={280} y={52} fill={accent} weight={600}>k = 3</T>
        </>
      ) : null}
      <SketchEllipse
        seedKey="oq/dot"
        cx={280}
        cy={180}
        w={lit ? 34 : 28}
        h={lit ? 34 : 28}
        stroke={accent}
        strokeWidth={lit ? 3 : 2}
        fill={accent}
      />
      <T x={280} y={208} fill={MUTED}>จุดคำถาม</T>

      {card(5, '5 WFH', 66, -15, accent)}
      {card(7, '7 ผสม', 84, 55, INK)}
      {card(2, '2 ลาป่วย', 72, 120, INK)}
      {showOutside ? card(1, '1 พักร้อน', 165, 150, danger) : null}
      {showOutside ? (
        <T x={137} y={298} fill={danger} weight={600}>1 อยู่นอกวง</T>
      ) : null}
    </svg>
  );
}

/** The kitchen turns one search slip into three slips with the same meaning. */
export function RewriteDesk({ step }: { step: 'one' | 'expand' | 'parts' | 'return' | 'drift' }) {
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
  const note =
    drift
      ? 'ความหมายเปลี่ยน'
      : step === 'parts'
        ? '1 ใบค้น · 2 กฎ · 3 object'
        : step === 'expand'
          ? 'ความหมายเดิมทุกใบ'
          : '';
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

      <T x={235} y={80} fill={MUTED}>ครัว</T>
      <SketchRect
        seedKey="rd/kitchen"
        x={180}
        y={96}
        w={110}
        h={92}
        rounded
        stroke={drift ? danger : INK}
        strokeWidth={drift ? 2.8 : 1.7}
        fill={drift ? danger : undefined}
      />
      <T x={235} y={124} weight={600}>เขียนใหม่</T>
      <T x={235} y={150} fill={drift ? danger : INK} weight={drift ? 700 : undefined}>
        {drift ? 'เกี่ยวข้อง' : '3 กฎ'}
      </T>
      <T x={235} y={176} fill={MUTED}>2–3 ใบ</T>

      <SketchArrow seedKey="rd/a2" x1={290} y1={142} x2={324} y2={142} stroke={drift ? danger : INK} strokeWidth={1.8} />

      {showSlips ? (
        <>
          {slips.map(([line1, line2], index) => {
            const y = 28 + index * 82;
            const colour = drift ? danger : INK;
            return (
              <g key={`rd/out/${index}`}>
                <SketchRect
                  seedKey={`rd/outbox/${index}`}
                  x={326}
                  y={y}
                  w={120}
                  h={56}
                  rounded
                  stroke={step === 'return' ? accent : colour}
                  strokeWidth={step === 'return' ? 2.6 : 1.7}
                />
                <T x={386} y={y + 20} fill={colour} weight={600}>{line1}</T>
                <T x={386} y={y + 42} fill={colour}>{line2}</T>
              </g>
            );
          })}
          {step === 'return' ? (
            <>
              <SketchRect seedKey="rd/object" x={312} y={16} w={148} h={252} rounded stroke={accent} strokeWidth={2.2} dashed />
              <T x={230} y={300} fill={accent} weight={600}>object · queries[]</T>
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="rd/empty" x1={290} y1={142} x2={324} y2={142} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchRect seedKey="rd/emptybox" x={326} y={110} w={120} h={64} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={386} y={142} fill={MUTED}>ยังไม่มี</T>
        </>
      )}

      {step === 'parts' ? (
        <>
          <Badge x={148} y={96} n="1" colour={accent} />
          <Badge x={300} y={96} n="2" colour={accent} />
          <Badge x={308} y={18} n="3" colour={accent} />
        </>
      ) : null}

      {note ? (
        <T x={230} y={318} fill={drift ? danger : step === 'return' ? accent : MUTED} weight={drift ? 600 : undefined}>
          {note}
        </T>
      ) : null}
    </svg>
  );
}

/** Three piles of three cards, a Map that keeps the first hit, and one sorted result row. */
export function MergeDesk({ step }: { step: 'three' | 'stacks' | 'parts' | 'dup' | 'first' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const stacks = [
    [
      ['5', '0.511'],
      ['7', '0.553'],
      ['2', '0.613'],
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
  const active = (index: number) => step !== 'first' || index === 0;
  const output =
    step === 'dup'
      ? [
          ['5', '0.478', danger],
          ['5', '0.480', danger],
          ['5', '0.511', danger],
        ]
      : step === 'first'
        ? [
            ['5', '0.511', INK],
            ['7', '0.553', INK],
            ['2', '0.614', danger],
          ]
        : [
            ['5', '0.511', INK],
            ['7', '0.553', INK],
            ['1', '0.609', INK],
          ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="สามใบค้นให้สามกอง การ์ดซ้ำถูก Map รวมเป็นกองเดียว หรือไม่ตัดซ้ำจนการ์ดใบเดิมเต็มสามช่อง"
      fontFamily="var(--rs-font)"
    >
      {[0, 1, 2].map((index) => {
        const x = 10 + index * 154;
        const on = active(index);
        return (
          <g key={`md/q/${index}`}>
            <SketchRect
              seedKey={`md/qbox/${index}`}
              x={x}
              y={6}
              w={132}
              h={48}
              rounded
              stroke={on ? (index === 0 && step === 'first' ? accent : INK) : MUTED}
              strokeWidth={index === 0 && step === 'first' ? 2.6 : 1.5}
              dashed={!on}
            />
            <T x={x + 66} y={22} fill={on ? INK : MUTED} weight={600}>{['WFH', 'ทำงานที่บ้าน', 'WFH'][index]}</T>
            <T x={x + 66} y={42} fill={on ? INK : MUTED}>{['กี่วันบ้าง', 'WFH', 'จำนวนวัน'][index]}</T>
          </g>
        );
      })}

      {[0, 1, 2].map((index) => {
        const x = 10 + index * 154;
        const on = active(index);
        return (
          <g key={`md/s/${index}`}>
            <SketchRect
              seedKey={`md/stack/${index}`}
              x={x}
              y={70}
              w={132}
              h={104}
              rounded
              stroke={on ? (step === 'first' && index === 0 ? accent : INK) : MUTED}
              strokeWidth={on ? 1.6 : 1.2}
              dashed={!on}
            />
            <T x={x + 66} y={84} fill={on ? MUTED : MUTED}>{`ใบค้น ${index + 1}`}</T>
            {stacks[index]!.map(([id, distance], row) => {
              const hot = step === 'stacks' && (id === '5' || id === '7');
              return (
                <T
                  key={`md/s/${index}/${row}`}
                  x={x + 66}
                  y={108 + row * 22}
                  mono
                  fill={!on ? MUTED : hot ? accent : INK}
                  weight={hot ? 700 : undefined}
                >
                  {id} · {distance}
                </T>
              );
            })}
          </g>
        );
      })}

      {[0, 1, 2].map((index) => {
        const x = 10 + index * 154 + 66;
        return (
          <SketchArrow
            key={`md/a/${index}`}
            seedKey={`md/a/${index}`}
            x1={x}
            y1={174}
            x2={index === 0 ? 130 : index === 2 ? 330 : 230}
            y2={192}
            stroke={active(index) ? INK : MUTED}
            strokeWidth={1.6}
            dashed={!active(index)}
          />
        );
      })}

      <SketchRect seedKey="md/map" x={80} y={192} w={300} h={44} rounded stroke={step === 'dup' ? danger : INK} strokeWidth={step === 'dup' ? 2.8 : 1.7} />
      <T x={230} y={206} mono fill={step === 'dup' ? danger : INK} weight={600}>Map by text</T>
      <T x={230} y={224} mono fill={MUTED}>has → set</T>
      {step === 'parts' ? <Badge x={70} y={200} n="1" colour={accent} /> : null}

      <SketchArrow seedKey="md/a4" x1={230} y1={236} x2={230} y2={258} stroke={INK} strokeWidth={1.6} />
      <T x={240} y={250} anchor="start" fill={MUTED}>กองเดียว</T>
      {step === 'parts' ? <Badge x={150} y={244} n="2" colour={accent} /> : null}

      {output.map(([id, distance, colour], index) => {
        const x = 10 + index * 154;
        return (
          <g key={`md/o/${index}`}>
            <SketchRect
              seedKey={`md/out/${index}`}
              x={x}
              y={262}
              w={132}
              h={44}
              rounded
              stroke={colour}
              strokeWidth={colour === danger ? 2.6 : 1.6}
              fill={colour === danger ? colour : undefined}
            />
            <T x={x + 66} y={284} mono fill={colour === danger ? INK : INK} weight={colour === danger ? 700 : 600}>
              {id} · {distance}
            </T>
          </g>
        );
      })}

      <T x={230} y={318} fill={step === 'dup' || step === 'first' ? danger : MUTED} weight={step === 'dup' || step === 'first' ? 600 : undefined}>
        {step === 'dup' ? 'ไม่ตัดซ้ำ: การ์ด 5 สามครั้ง' : step === 'first' ? 'ค้นใบแรก: การ์ด 2 ติดมา' : '3 ใบ ไม่ซ้ำ'}
      </T>
    </svg>
  );
}
