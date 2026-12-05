// Part 47's drawing: the graph's stations walk the order file, and whatever the graph sends out
// falls down the line into our code's answer bowl. What falls depends on the stream mode:
// note cards per station (`updates`), whole-file cards (`values`), the kitchen's words (`messages`).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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

export type StreamStep = 'invoke' | 'updates' | 'values' | 'messages' | 'both';

export type StreamMark =
  | 'note'
  | 'loop'
  | 'key'
  | 'file'
  | 'input'
  | 'missing'
  | 'words'
  | 'recall'
  | 'danger'
  | 'silent';

type Station = { name: string; lit?: boolean };

const CARD_X = 170;
const CARD_W = 292;
const CARD_H = 26;
const CARD_Y = [156, 190, 224];
const BOWL_TOP = 268;
const FILE_W = 396;

/** The station boxes of lesson 52 (two stations) or of the probe graph (increment → log → describe). */
function Graph({ stations, mark }: { stations: Station[]; mark?: StreamMark }) {
  const n = stations.length;
  const boxW = n === 2 ? 190 : 130;
  const gap = n === 2 ? 16 : 12;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  let x = 12;
  return (
    <g>
      <SketchArrow seedKey="sd/in" x1={2} y1={44} x2={9} y2={44} stroke={MUTED} strokeWidth={1.6} />
      {stations.map((station, index) => {
        const lit = station.lit === true;
        const wrong = mark === 'missing' && station.name === 'log';
        const cx = x;
        x += boxW + gap;
        return (
          <g key={station.name}>
            <SketchRect
              seedKey={`sd/box/${station.name}`}
              x={cx}
              y={20}
              w={boxW}
              h={48}
              rounded
              stroke={wrong ? danger : lit ? accent : INK}
              strokeWidth={wrong || lit ? 2.6 : 1.6}
              fill={lit ? accent : wrong ? danger : undefined}
              fillOpacity={wrong ? 0.1 : undefined}
            />
            <T x={cx + boxW / 2} y={44} mono weight={lit || wrong ? 600 : undefined} fill={wrong ? danger : INK}>
              {station.name}
            </T>
            {index < n - 1 ? (
              <SketchArrow
                seedKey={`sd/arrow/${index}`}
                x1={cx + boxW + 2}
                y1={44}
                x2={cx + boxW + gap - 2}
                y2={44}
                stroke={INK}
                strokeWidth={1.6}
              />
            ) : null}
          </g>
        );
      })}
      <SketchArrow seedKey="sd/end" x1={x - gap + 2} y1={44} x2={x + 10} y2={44} stroke={MUTED} strokeWidth={1.6} />
    </g>
  );
}

/** One card on the line: an optional tag on the left (the station or the mode) and its value on the right. */
function Card({
  y,
  tag,
  value,
  lit,
  danger,
  ghost,
  mono = true,
}: {
  y: number;
  tag?: string;
  value: string;
  lit?: boolean;
  danger?: boolean;
  ghost?: boolean;
  mono?: boolean;
}) {
  const stroke = danger ? roleColour('danger') : lit ? roleColour('accent') : ghost ? MUTED : INK;
  return (
    <g>
      <SketchRect
        seedKey={`sd/card/${y}`}
        x={CARD_X}
        y={y}
        w={CARD_W}
        h={CARD_H}
        rounded
        stroke={stroke}
        strokeWidth={lit || danger ? 2.4 : 1.4}
        fill={lit ? roleColour('accent') : undefined}
        fillOpacity={lit ? 0.12 : undefined}
        dashed={ghost}
      />
      {tag ? (
        <T x={CARD_X + 12} y={y + CARD_H / 2} anchor="start" mono fill={lit ? roleColour('accent') : MUTED}>
          {tag}
        </T>
      ) : null}
      <T
        x={tag ? CARD_X + CARD_W - 12 : CARD_X + 12}
        y={y + CARD_H / 2}
        anchor={tag ? 'end' : 'start'}
        mono={mono}
        fill={danger ? roleColour('danger') : INK}
      >
        {value}
      </T>
    </g>
  );
}

/** The file card under the stations: what the order file holds right now. */
function FileCard({ count, lit }: { count: string; lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect
        seedKey="sd/file"
        x={12}
        y={76}
        w={FILE_W}
        h={64}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.4 : 1.6}
      />
      <T x={24} y={97} anchor="start" fill={lit ? accent : MUTED}>
        แฟ้มออเดอร์
      </T>
      <T x={24} y={127} anchor="start" mono>
        {`count ${count} · label ''`}
      </T>
    </g>
  );
}

function Bowl({ silent }: { silent?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchPath
        seedKey="sd/bowl"
        d={`M 142 ${BOWL_TOP - 2} C 150 ${BOWL_TOP + 40} 222 ${BOWL_TOP + 66} 306 ${BOWL_TOP + 66} C 390 ${BOWL_TOP + 66} 462 ${BOWL_TOP + 40} 470 ${BOWL_TOP - 2}`}
        stroke={silent ? MUTED : INK}
        strokeWidth={1.8}
      />
      <SketchLine
        seedKey="sd/rim"
        x1={148}
        y1={BOWL_TOP}
        x2={464}
        y2={BOWL_TOP}
        stroke={silent ? MUTED : accent}
        strokeWidth={2}
      />
      <T x={306} y={BOWL_TOP + 30} fill={MUTED} weight={600}>
        ชามคำตอบ
      </T>
    </g>
  );
}

export function StreamDesk({ step, highlight }: { step: StreamStep; highlight?: StreamMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const messages = step === 'messages';
  const showChat = messages && highlight !== 'silent';
  const invoke = step === 'invoke';
  const values = step === 'values';
  const both = step === 'both';
  const missing = highlight === 'missing';
  const silent = highlight === 'silent';

  const stations: Station[] = missing
    ? [{ name: 'increment' }, { name: 'log' }, { name: 'describe' }]
    : [{ name: 'increment', lit: highlight === 'note' }, { name: 'describe' }];

  // the line: lit when the loop is what the slide is about, dashed when nothing arrives per step
  const wireLit = highlight === 'loop';
  const wireDashed = invoke || silent;
  const wireY1 = showChat ? 100 : 140;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 344"
      role="img"
      aria-label="กราฟเดินแฟ้มออเดอร์ผ่านสถานี แล้วส่งสิ่งต่าง ๆ ลงมาที่ชามคำตอบของโค้ดเรา"
      fontFamily="var(--rs-font)"
    >
      {showChat ? (
        <g>
          <SketchRect seedKey="sd/chat" x={12} y={14} w={396} h={82} rounded stroke={INK} strokeWidth={1.8} />
          <T x={210} y={34} mono weight={700}>
            chat
          </T>
          <SketchRect
            seedKey="sd/kitchen"
            x={38}
            y={50}
            w={344}
            h={34}
            rounded
            dashed
            stroke={highlight === 'words' ? accent : MUTED}
            strokeWidth={highlight === 'words' ? 2.4 : 1.4}
            fill={highlight === 'words' ? accent : undefined}
            fillOpacity={highlight === 'words' ? 0.12 : undefined}
          />
          <T x={210} y={67} fill={highlight === 'words' ? accent : INK} weight={highlight === 'words' ? 600 : undefined}>
            ครัว (llm.invoke)
          </T>
        </g>
      ) : (
        <>
          <Graph stations={stations} mark={missing ? 'missing' : undefined} />
          <FileCard count={missing ? '1' : '0'} lit={highlight === 'file'} />
        </>
      )}

      {/* the line from the graph down to the bowl */}
      <SketchLine
        seedKey="sd/wire"
        x1={150}
        y1={wireY1}
        x2={150}
        y2={BOWL_TOP - 4}
        stroke={wireLit ? accent : MUTED}
        strokeWidth={wireLit ? 2.8 : 1.6}
        dashed={wireDashed}
      />
      <SketchArrow
        seedKey="sd/wire/end"
        x1={150}
        y1={BOWL_TOP - 10}
        x2={150}
        y2={BOWL_TOP + 2}
        stroke={wireLit ? accent : MUTED}
        strokeWidth={wireLit ? 2.8 : 1.6}
        dashed={wireDashed}
      />

      {/* what arrived */}
      {invoke ? (
        <>
          <T x={CARD_X + 6} y={208} anchor="start" fill={MUTED}>
            ผลลัพธ์
          </T>
          <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" />
        </>
      ) : null}

      {step === 'updates' && !missing ? (
        highlight === 'danger' ? (
          <>
            <Card y={CARD_Y[0]} tag="increment" value="count: 1" lit />
            <T x={CARD_X + CARD_W / 2} y={204} mono fill={danger} weight={700}>
              chunk.count = undefined
            </T>
            <SketchArrow
              seedKey="sd/danger"
              x1={CARD_X + CARD_W / 2}
              y1={196}
              x2={CARD_X + CARD_W / 2}
              y2={CARD_Y[0] + CARD_H + 2}
              stroke={danger}
              strokeWidth={2}
            />
          </>
        ) : (
          <>
            <Card y={CARD_Y[0]} tag="increment" value="count: 1" lit={highlight === 'note' || highlight === 'key'} />
            <Card y={CARD_Y[1]} tag="describe" value="label: 'นับได้ 1'" lit={highlight === 'key'} />
          </>
        )
      ) : null}

      {values ? (
        missing ? (
          <>
            <Card y={CARD_Y[0]} value="input · count 0 · label ''" />
            <SketchRect
              seedKey="sd/hole"
              x={CARD_X}
              y={CARD_Y[1]}
              w={CARD_W}
              h={CARD_H}
              rounded
              dashed
              stroke={danger}
              strokeWidth={2}
            />
            <T x={CARD_X + CARD_W / 2} y={CARD_Y[1] + CARD_H / 2} fill={danger} weight={600}>
              log: ไม่มีก้อน
            </T>
            <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" />
          </>
        ) : (
          <>
            <Card y={CARD_Y[0]} value="input · count 0 · label ''" lit={highlight === 'input' || highlight === 'file'} />
            <Card y={CARD_Y[1]} value="count 1 · label ''" lit={highlight === 'file'} />
            <Card y={CARD_Y[2]} value="count 1 · label 'นับได้ 1'" lit={highlight === 'file'} />
          </>
        )
      ) : null}

      {messages && !silent ? (
        highlight === 'recall' ? (
          <>
            <g>
              <SketchRect
                seedKey="sd/pair"
                x={CARD_X}
                y={CARD_Y[0]}
                w={CARD_W}
                h={CARD_H}
                rounded
                stroke={accent}
                strokeWidth={2.4}
              />
              <SketchLine
                seedKey="sd/pair/div"
                x1={CARD_X + 110}
                y1={CARD_Y[0] + 4}
                x2={CARD_X + 110}
                y2={CARD_Y[0] + CARD_H - 4}
                stroke={MUTED}
                strokeWidth={1.2}
              />
              <T x={CARD_X + 12} y={CARD_Y[0] + CARD_H / 2} anchor="start" mono fill={accent}>
                chunk
              </T>
              <T x={CARD_X + 122} y={CARD_Y[0] + CARD_H / 2} anchor="start" mono>
                metadata · chat
              </T>
            </g>
            <Card y={CARD_Y[1]} tag="chat" value="text ว่าง → ข้าม" ghost />
            <Card y={CARD_Y[2]} tag="chat" value="มีชาย" />
          </>
        ) : (
          <>
            <Card y={CARD_Y[0]} tag="chat" value="มีชาย" lit={highlight === 'words'} />
            <Card y={CARD_Y[1]} tag="chat" value="เดินเข้า" lit={highlight === 'words'} />
            <Card y={CARD_Y[2]} tag="chat" value="ร้านอาหาร" lit={highlight === 'words'} />
          </>
        )
      ) : null}

      {both ? (
        <>
          <Card y={CARD_Y[0]} tag="updates" value="count: 1" />
          <Card y={CARD_Y[1]} tag="values" value="count 1" />
          <Card y={CARD_Y[2]} tag="messages" value="มีชาย" mono={false} />
        </>
      ) : null}

      {silent ? (
        <>
          <T x={CARD_X + CARD_W / 2} y={200} fill={danger} weight={700}>
            ได้ 0 ก้อน
          </T>
          <T x={CARD_X + CARD_W / 2} y={226} fill={MUTED}>
            ไม่มีครัว ไม่มีคำให้ฟัง
          </T>
        </>
      ) : null}

      <Bowl silent={silent} />
    </svg>
  );
}

/** A narrow vertical flow for the "ต่อไป:" intro slides. */
export function StreamFlow({ steps, highlight }: { steps: string[]; highlight?: number }) {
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
          <g key={index}>
            <SketchRect
              seedKey={`sf/${index}`}
              x={26}
              y={y}
              w={W - 52}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
            />
            <T x={W / 2} y={y + BOX / 2} weight={600} fill={lit ? accent : INK}>
              {label}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`sf/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
