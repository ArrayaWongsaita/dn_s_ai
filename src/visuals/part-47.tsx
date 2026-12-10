// Part 47's drawings. One graph walks the order file through two stations; what the stream
// sends out falls into the answer bowl below. StreamDesk shows the cards `updates` and `values`
// send (one card per station, or the whole file each step); QuietDesk shows the probe graph where
// a station returns {} and `values` has nothing to send; TokenDesk shows the kitchen's words
// arriving as chunks while the station only calls `llm.invoke`.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

const CARD_X = 158;
const CARD_W = 290;
const CARD_H = 28;
const CARD_Y = [160, 196, 232];
const BOWL_TOP = 268;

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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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

/** A card on the stream: an optional tag on the left (the station) and its value on the right. */
function Card({ y, tag, value, lit, h = CARD_H }: { y: number; tag?: string; value: string; lit?: boolean; h?: number }) {
  const accent = roleColour('accent');
  const stroke = lit ? accent : INK;
  return (
    <g>
      <SketchRect
        seedKey={`sd/card/${tag ?? ''}/${value}/${y}`}
        x={CARD_X}
        y={y}
        w={CARD_W}
        h={h}
        rounded
        stroke={stroke}
        strokeWidth={lit ? 2.4 : 1.4}
        fill={lit ? accent : undefined}
        fillOpacity={lit ? 0.12 : undefined}
      />
      {tag ? (
        <T x={CARD_X + 10} y={y + h / 2} anchor="start" size={16} mono fill={lit ? accent : MUTED}>
          {tag}
        </T>
      ) : null}
      <T
        x={tag ? CARD_X + CARD_W - 10 : CARD_X + 10}
        y={y + h / 2}
        anchor={tag ? 'end' : 'start'}
        size={16}
        mono
      >
        {value}
      </T>
    </g>
  );
}

/** The order file under the stations: the state the graph carries. */
function FileCard({ count, lit }: { count: string; lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect
        seedKey="sd/file"
        x={12}
        y={84}
        w={300}
        h={58}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.6}
      />
      <T x={24} y={104} anchor="start" size={16} fill={lit ? accent : MUTED}>
        แฟ้มออเดอร์
      </T>
      <T x={24} y={130} anchor="start" size={16} mono>
        {`count ${count} · label ''`}
      </T>
    </g>
  );
}

/** The bowl the answer of Part 6/13 pours into: what the graph sends lands here. */
function Bowl() {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchPath
        seedKey="sd/bowl"
        d={`M 132 ${BOWL_TOP} C 140 ${BOWL_TOP + 32} 214 ${BOWL_TOP + 48} 292 ${BOWL_TOP + 48} C 370 ${BOWL_TOP + 48} 444 ${BOWL_TOP + 32} 452 ${BOWL_TOP}`}
        stroke={INK}
        strokeWidth={1.8}
      />
      <SketchLine seedKey="sd/rim" x1={134} y1={BOWL_TOP} x2={450} y2={BOWL_TOP} stroke={accent} strokeWidth={2} />
      <T x={292} y={BOWL_TOP + 28} size={16} fill={MUTED} weight={600}>
        ชามคำตอบ
      </T>
    </g>
  );
}

/** The stream line from the graph down into the bowl. */
function Wire({ dashed }: { dashed?: boolean }) {
  return (
    <g>
      <SketchLine
        seedKey="sd/wire"
        x1={140}
        y1={144}
        x2={140}
        y2={BOWL_TOP - 10}
        stroke={dashed ? MUTED : INK}
        strokeWidth={1.6}
        dashed={dashed}
      />
      <SketchArrow
        seedKey="sd/wire/end"
        x1={140}
        y1={BOWL_TOP - 16}
        x2={140}
        y2={BOWL_TOP - 1}
        stroke={dashed ? MUTED : INK}
        strokeWidth={1.6}
        dashed={dashed}
      />
    </g>
  );
}

/** The two stations of lesson 52, in the same place on every slide of the Part. */
function Graph({ lit }: { lit?: boolean }) {
  const accent = roleColour('accent');
  const station = (x: number, name: string, on: boolean) => (
    <g>
      <SketchRect
        seedKey={`sd/station/${name}`}
        x={x}
        y={18}
        w={140}
        h={48}
        rounded
        stroke={on ? accent : INK}
        strokeWidth={on ? 2.6 : 1.6}
        fill={on ? accent : undefined}
        fillOpacity={on ? 0.1 : undefined}
      />
      <T x={x + 70} y={42} size={17} mono weight={on ? 600 : undefined}>
        {name}
      </T>
    </g>
  );
  return (
    <g>
      <SketchEllipse seedKey="sd/start" cx={42} cy={42} w={54} h={26} stroke={INK} strokeWidth={1.5} />
      <T x={42} y={42} size={16} mono>
        START
      </T>
      <SketchArrow seedKey="sd/a1" x1={70} y1={42} x2={79} y2={42} stroke={INK} strokeWidth={1.4} />
      {station(80, 'increment', lit === true)}
      <SketchArrow seedKey="sd/a2" x1={220} y1={42} x2={233} y2={42} stroke={INK} strokeWidth={1.4} />
      {station(234, 'describe', false)}
      <SketchArrow seedKey="sd/a3" x1={374} y1={42} x2={385} y2={42} stroke={INK} strokeWidth={1.4} />
      <SketchEllipse seedKey="sd/end" cx={411} cy={42} w={48} h={26} stroke={INK} strokeWidth={1.5} />
      <T x={411} y={42} size={16} mono>
        END
      </T>
    </g>
  );
}

export type StreamVariant = 'invoke' | 'updates' | 'values';
export type StreamMark = 'station' | 'chunk' | 'input' | 'file' | 'danger';

export function StreamDesk({ variant, highlight }: { variant: StreamVariant; highlight?: StreamMark }) {
  const bad = roleColour('danger');
  const lit = highlight === 'station';
  const values = variant === 'values';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="กราฟสองสถานี increment และ describe เขียนแฟ้มออเดอร์ แล้วส่งก้อนลงชามคำตอบ"
      fontFamily="var(--rs-font)"
    >
      <Graph lit={lit} />
      <FileCard count="0" lit={highlight === 'file'} />
      <Wire dashed={variant === 'invoke'} />

      {variant === 'invoke' ? (
        <g>
          <T x={CARD_X + CARD_W / 2} y={218} size={16} fill={MUTED}>
            แฟ้มสุดท้าย
          </T>
          <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" />
        </g>
      ) : null}

      {variant === 'updates' && highlight !== 'danger' ? (
        <g>
          <Card y={CARD_Y[0]} tag="increment" value="count: 1" lit={highlight === 'chunk'} />
          <Card y={CARD_Y[1]} tag="describe" value="label: 'นับได้ 1'" />
        </g>
      ) : null}

      {variant === 'updates' && highlight === 'danger' ? (
        <g>
          <Card y={CARD_Y[0]} tag="increment" value="count: 1" />
          <SketchRect
            seedKey="sd/danger"
            x={CARD_X + 12}
            y={210}
            w={CARD_W - 24}
            h={26}
            rounded
            dashed
            stroke={bad}
            strokeWidth={2}
          />
          <T x={CARD_X + CARD_W / 2} y={223} size={16} mono fill={bad} weight={700}>
            chunk.count = undefined
          </T>
          <SketchArrow
            seedKey="sd/danger/arrow"
            x1={CARD_X + CARD_W / 2}
            y1={208}
            x2={CARD_X + CARD_W / 2}
            y2={CARD_Y[0] + CARD_H + 2}
            stroke={bad}
            strokeWidth={2}
          />
        </g>
      ) : null}

      {values ? (
        <g>
          <Card y={CARD_Y[0]} value="count 0 · label ''" lit={highlight === 'input'} />
          <Card y={CARD_Y[1]} value="count 1 · label ''" />
          <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" />
        </g>
      ) : null}

      <Bowl />
    </svg>
  );
}

/** Three stations: the probe graph from ORIG-NOTES. `log` returns {} and values skips its step. */
export function QuietDesk({ highlight }: { highlight?: 'log' }) {
  const accent = roleColour('accent');
  const station = (x: number, name: string, on: boolean, w: number) => (
    <g>
      <SketchRect
        seedKey={`qd/station/${name}`}
        x={x}
        y={18}
        w={w}
        h={48}
        rounded
        stroke={on ? accent : INK}
        strokeWidth={on ? 2.6 : 1.6}
        fill={on ? accent : undefined}
        fillOpacity={on ? 0.1 : undefined}
      />
      <T x={x + w / 2} y={42} size={17} mono weight={on ? 600 : undefined}>
        {name}
      </T>
    </g>
  );
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="กราฟสามสถานี increment log describe ที่สถานี log คืน {} และ values ไม่ส่งก้อนของก้าวนั้น"
      fontFamily="var(--rs-font)"
    >
      {station(12, 'increment', false, 136)}
      <SketchArrow seedKey="qd/a1" x1={148} y1={42} x2={166} y2={42} stroke={INK} strokeWidth={1.5} />
      {station(168, 'log', highlight === 'log', 124)}
      <SketchArrow seedKey="qd/a2" x1={292} y1={42} x2={308} y2={42} stroke={INK} strokeWidth={1.5} />
      {station(310, 'describe', false, 136)}

      <FileCard count="0" />
      <Wire />

      <Card y={CARD_Y[0]} value="input · count 0 · label ''" h={26} />
      <SketchRect
        seedKey="qd/hole"
        x={CARD_X}
        y={CARD_Y[1] - 4}
        w={CARD_W}
        h={32}
        rounded
        dashed
        stroke={accent}
        strokeWidth={highlight === 'log' ? 2.6 : 2}
      />
      <T x={CARD_X + 10} y={CARD_Y[1] + 16} anchor="start" size={16} mono fill={accent} weight={600}>
        log: ไม่มีก้อน
      </T>
      <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" h={26} />

      <Bowl />
    </svg>
  );
}

export function TokenDesk({ highlight }: { highlight?: 'kitchen' }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const chips = [
    { y: 136, text: 'เรื่อง' },
    { y: 178, text: 'ตลก' },
    { y: 220, text: 'สั้น ๆ:' },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="สถานี chat เรียก llm.invoke ครัวพูดทีละก้อน มีป้าย chat กำกับ แล้วก้อนตกลงชามคำตอบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="td/chat" x={12} y={18} w={214} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={119} y={40} size={17} mono>
        chat
      </T>
      <T x={119} y={66} size={16} mono fill={MUTED}>
        llm.invoke
      </T>
      <SketchArrow seedKey="td/arrow" x1={228} y1={50} x2={243} y2={50} stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="td/kitchen"
        x={246}
        y={18}
        w={202}
        h={64}
        rounded
        stroke={highlight === 'kitchen' ? accent : INK}
        strokeWidth={highlight === 'kitchen' ? 2.6 : 1.8}
        fill={highlight === 'kitchen' ? accent : undefined}
        fillOpacity={highlight === 'kitchen' ? 0.1 : undefined}
      />
      <T x={347} y={50} size={18} weight={highlight === 'kitchen' ? 600 : undefined}>
        ครัว
      </T>

      <SketchLine seedKey="td/wire" x1={347} y1={82} x2={347} y2={BOWL_TOP - 10} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="td/wire/end" x1={347} y1={BOWL_TOP - 16} x2={347} y2={BOWL_TOP - 1} stroke={INK} strokeWidth={1.6} />

      {chips.map((chip) => (
        <g key={chip.text}>
          <SketchRect
            seedKey={`td/chip/${chip.y}`}
            x={262}
            y={chip.y}
            w={170}
            h={30}
            rounded
            stroke={ok}
            strokeWidth={1.6}
            fill={ok}
            fillOpacity={0.1}
          />
          <T x={272} y={chip.y + 15} anchor="start" size={16} mono fill={MUTED}>
            chat
          </T>
          <T x={422} y={chip.y + 15} anchor="end" size={16} mono>
            {chip.text}
          </T>
        </g>
      ))}

      <Bowl />
    </svg>
  );
}
