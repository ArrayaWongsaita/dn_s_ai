// Part 48's drawings: the five stream modes on one board, the channel a station
// writes into (custom) ending in the answer bowl, two modes arriving tagged, and
// the log of every event that debug mode reports.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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

/** A stroke box with one label in its middle. */
function Box(props: { x: number; y: number; w: number; h: number; label: string; colour: string; width?: number; dashed?: boolean; fill?: string; size?: number; mono?: boolean }) {
  const { x, y, w, h, label, colour, width = 1.6, dashed, fill, size = 17, mono } = props;
  return (
    <g>
      <SketchRect seedKey={`b/${x}/${y}/${w}/${label}`} x={x} y={y} w={w} h={h} rounded stroke={colour} strokeWidth={width} dashed={dashed} fill={fill} />
      <T x={x + w / 2} y={y + h / 2} size={size} mono={mono} weight={width > 2 ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
}

/** Two strokes, so a mark that means "no" needs no glyph from the font. */
function Cross({ x, y, size = 8, colour }: { x: number; y: number; size?: number; colour: string }) {
  return (
    <g>
      <SketchLine seedKey={`x/${x}/${y}/1`} x1={x - size} y1={y - size} x2={x + size} y2={y + size} stroke={colour} strokeWidth={2.6} />
      <SketchLine seedKey={`x/${x}/${y}/2`} x1={x - size} y1={y + size} x2={x + size} y2={y - size} stroke={colour} strokeWidth={2.6} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: the five stream modes, the three of Part 47 and the two new */
/* ------------------------------------------------------------------ */

const KNOWN = [
  { label: 'values', x: 16, w: 132 },
  { label: 'updates', x: 160, w: 132 },
  { label: 'messages', x: 304, w: 140 },
];

export function ModeBoard() {
  const accent = roleColour('accent');
  const known = roleColour('neutral');
  return (
    <svg className="rs-figure" viewBox="0 0 460 222" role="img" aria-label="ห้าโหมดของ streamMode: values updates messages ของเดิม และ custom debug ของ Part นี้" fontFamily="var(--rs-font)">
      <T x={16} y={20} anchor="start" size={18} mono weight={700}>
        streamMode
      </T>
      <T x={16} y={42} anchor="start" fill={MUTED}>
        ของกราฟ · Part 47
      </T>
      {KNOWN.map((mode) => (
        <Box key={mode.label} x={mode.x} y={62} w={mode.w} h={42} label={mode.label} colour={known} mono size={18} />
      ))}
      <SketchLine seedKey="mb/rule" x1={16} y1={122} x2={444} y2={122} stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={16} y={140} anchor="start" fill={MUTED}>
        ของ Part นี้
      </T>
      <Box x={16} y={160} w={200} h={50} label="custom" colour={accent} width={2.2} fill={accent} mono size={19} />
      <Box x={224} y={160} w={220} h={50} label="debug" colour={accent} width={2.2} fill={accent} mono size={19} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: station → writer → the custom switch → the answer bowl      */
/* ------------------------------------------------------------------ */

export type WriterStep = 'silent' | 'base' | 'on' | 'off' | 'drop';
export type WriterMark = 'station' | 'writer' | 'switch' | 'chunks';

const STEP1 = { x: 88, y: 22, w: 112, h: 52 };
const STEP2 = { x: 216, y: 22, w: 112, h: 52 };
const TAB1 = { x: 108, y: 84, w: 72, h: 28 };
const TAB2 = { x: 236, y: 84, w: 72, h: 28 };
const SWITCH = { x: 138, y: 148, w: 140, h: 38 };

export function WriterDesk({ step, mark }: { step: WriterStep; mark?: WriterMark }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const bad = roleColour('danger');
  const wired = step !== 'silent';
  const open = step === 'on' || step === 'drop';
  const shut = step === 'off';
  const mute = step === 'drop';
  const lit = (m: WriterMark) => mark === m;
  const switchColour = open ? ok : shut ? bad : lit('switch') ? accent : INK;

  const tab = (box: { x: number; y: number; w: number; h: number }, key: string) => {
    const on = lit('writer') && key === '1';
    return (
      <g>
        <SketchRect
          seedKey={`wd/tab/${key}`}
          x={box.x}
          y={box.y}
          w={box.w}
          h={box.h}
          rounded
          stroke={on ? accent : INK}
          strokeWidth={on ? 2.8 : 1.5}
          fill={on ? accent : undefined}
        />
        <T x={box.x + box.w / 2} y={box.y + box.h / 2} mono>
          writer
        </T>
      </g>
    );
  };

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กราฟ START step1 step2 END ส่งก้อนผ่านช่อง writer และสวิตช์ custom ลงชามคำตอบ" fontFamily="var(--rs-font)">
      {/* the graph */}
      <SketchEllipse seedKey="wd/start" cx={42} cy={48} w={56} h={30} stroke={INK} strokeWidth={1.6} />
      <T x={42} y={48}>START</T>
      <SketchArrow seedKey="wd/a1" x1={71} y1={48} x2={84} y2={48} stroke={INK} strokeWidth={1.5} />
      <SketchRect
        seedKey="wd/step1"
        x={STEP1.x}
        y={STEP1.y}
        w={STEP1.w}
        h={STEP1.h}
        rounded
        stroke={lit('station') ? accent : INK}
        strokeWidth={lit('station') ? 2.8 : 1.6}
        fill={lit('station') ? accent : undefined}
      />
      <T x={STEP1.x + STEP1.w / 2} y={STEP1.y + STEP1.h / 2} size={18} mono>
        step1
      </T>
      <SketchArrow seedKey="wd/a2" x1={201} y1={48} x2={214} y2={48} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="wd/step2" x={STEP2.x} y={STEP2.y} w={STEP2.w} h={STEP2.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={STEP2.x + STEP2.w / 2} y={STEP2.y + STEP2.h / 2} size={18} mono>
        step2
      </T>
      <SketchArrow seedKey="wd/a3" x1={329} y1={48} x2={342} y2={48} stroke={INK} strokeWidth={1.5} />
      <SketchEllipse seedKey="wd/end" cx={371} cy={48} w={54} h={30} stroke={INK} strokeWidth={1.6} />
      <T x={371} y={48}>END</T>

      {/* one writer per station, and the switch both wires reach */}
      {wired ? (
        <g>
          {tab(TAB1, '1')}
          {tab(TAB2, '2')}
          <SketchPath seedKey="wd/w1" d="M144,112 V124" stroke={mute ? bad : INK} strokeWidth={1.5} dashed={mute} />
          <SketchPath seedKey="wd/w2" d="M272,112 V124" stroke={mute ? bad : INK} strokeWidth={1.5} dashed={mute} />
          <SketchLine seedKey="wd/bus" x1={144} y1={124} x2={272} y2={124} stroke={mute ? bad : INK} strokeWidth={1.5} dashed={mute} />
          <SketchPath seedKey="wd/drop" d="M208,124 V146" stroke={mute ? bad : INK} strokeWidth={1.5} dashed={mute} />
          <SketchRect
            seedKey="wd/switch"
            x={SWITCH.x}
            y={SWITCH.y}
            w={SWITCH.w}
            h={SWITCH.h}
            rounded
            stroke={switchColour}
            strokeWidth={lit('switch') || open || shut ? 2.8 : 1.8}
            dashed={!open}
            fill={open ? ok : undefined}
          />
          <T x={SWITCH.x + SWITCH.w / 2} y={SWITCH.y + SWITCH.h / 2} size={18} mono weight={lit('switch') ? 600 : undefined}>
            custom
          </T>
          {shut ? <Cross x={256} y={167} size={7} colour={bad} /> : null}
          {mute ? <Cross x={208} y={135} colour={bad} size={7} /> : null}
          <SketchArrow seedKey="wd/to-bowl" x1={208} y1={186} x2={208} y2={204} stroke={open ? ok : shut ? bad : INK} strokeWidth={1.8} dashed={!open} />
        </g>
      ) : null}

      {/* the answer bowl */}
      <T x={330} y={196} fill={MUTED}>
        ชามคำตอบ
      </T>
      <SketchPath seedKey="wd/bowl" d="M64,210 H404 Q398,302 234,302 Q70,302 64,210 Z" stroke={INK} strokeWidth={1.8} />
      {step === 'on' ? (
        <g>
          <Box x={120} y={222} w={228} h={26} label="33%" colour={ok} width={lit('chunks') ? 2.6 : 1.6} fill={ok} mono size={18} />
          <Box x={120} y={256} w={228} h={26} label="66%" colour={ok} width={lit('chunks') ? 2.6 : 1.6} fill={ok} mono size={18} />
        </g>
      ) : (
        <T x={234} y={260} fill={MUTED}>
          ยังว่าง
        </T>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: two modes arriving in one bowl, each chunk tagged           */
/* ------------------------------------------------------------------ */

const LANE_ROWS = [
  { tag: 'custom', value: '33%' },
  { tag: 'updates', value: 'step1' },
  { tag: 'custom', value: '66%' },
  { tag: 'updates', value: 'step2' },
];

export function ModeLanes({ step }: { step: 'two' | 'pair' | 'one' }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const bad = roleColour('danger');
  const single = step === 'one';
  const rows = single ? [LANE_ROWS[0]] : LANE_ROWS;
  const colour = (tag: string) => (tag === 'custom' ? accent : secondary);

  const row = (entry: { tag: string; value: string }, y: number, index: number) => (
    <g key={`${entry.tag}/${index}`}>
      <SketchRect seedKey={`ml/row/${index}`} x={216} y={y} w={220} h={38} rounded stroke={INK} strokeWidth={1.3} />
      <SketchRect seedKey={`ml/tag/${index}`} x={216} y={y} w={84} h={38} rounded stroke={colour(entry.tag)} strokeWidth={1.5} fill={colour(entry.tag)} />
      <T x={258} y={y + 19} mono weight={600}>
        {entry.tag}
      </T>
      <T x={312} y={y + 19} anchor="start" mono>
        {entry.value}
      </T>
    </g>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 460 282" role="img" aria-label="สองโหมด custom และ updates ส่งก้อนที่ติดป้ายโหมดมาลงชามคำตอบเดียวกัน" fontFamily="var(--rs-font)">
      <T x={78} y={44} fill={MUTED}>
        {single ? 'หนึ่งโหมด' : 'สองโหมด'}
      </T>
      <Box x={12} y={64} w={132} h={40} label="custom" colour={accent} mono />
      {single ? null : <Box x={12} y={124} w={132} h={40} label="updates" colour={secondary} mono />}

      <SketchPath seedKey="ml/m1" d="M144,84 H180 Q198,84 198,102 V168" stroke={MUTED} strokeWidth={1.5} dashed />
      {single ? null : <SketchPath seedKey="ml/m2" d="M144,144 H186 Q198,144 198,160" stroke={MUTED} strokeWidth={1.5} dashed />}
      <SketchArrow seedKey="ml/in" x1={198} y1={168} x2={206} y2={168} stroke={MUTED} strokeWidth={1.5} />

      <T x={326} y={22}>ชามคำตอบ</T>
      <SketchRect seedKey="ml/bowl" x={206} y={40} w={240} h={226} rounded stroke={INK} strokeWidth={1.7} />

      {step === 'pair' || single ? (
        <g>
          <T x={258} y={56} size={16} fill={single ? MUTED : INK} weight={600}>
            mode
          </T>
          <T x={326} y={56} size={16} fill={single ? bad : INK} weight={600}>
            chunk
          </T>
        </g>
      ) : null}

      {rows.map((entry, index) => row(entry, 80 + index * 46, index))}

      {single ? (
        <g>
          <SketchArrow seedKey="ml/wrong" x1={326} y1={126} x2={326} y2={152} stroke={bad} strokeWidth={2} dashed />
          <T x={326} y={170} mono fill={bad} weight={600}>
            progress: undefined
          </T>
          <T x={326} y={238} size={16} mono fill={MUTED}>
            streamMode: [&quot;custom&quot;]
          </T>
        </g>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the log of every event that debug reports                  */
/* ------------------------------------------------------------------ */

export type DebugStep = 'events' | 'types' | 'step' | 'payload' | 'count';

const EVENTS = [
  { type: 'task', name: 'step1', top: 44 },
  { type: 'task_result', name: 'step1', top: 92 },
  { type: 'task', name: 'step2', top: 152 },
  { type: 'task_result', name: 'step2', top: 200 },
];

export function DebugLog({ step }: { step: DebugStep }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const bad = roleColour('danger');
  const on = (mark: DebugStep) => step === mark;

  return (
    <svg className="rs-figure" viewBox="0 0 460 288" role="img" aria-label="กราฟสองสถานี และ log ของ debug ที่มี task กับ task_result ของแต่ละก้าว" fontFamily="var(--rs-font)">
      {/* the graph the events come from */}
      <SketchEllipse seedKey="dl/start" cx={42} cy={26} w={68} h={28} stroke={INK} strokeWidth={1.5} />
      <T x={42} y={26} size={16} mono>
        START
      </T>
      <SketchArrow seedKey="dl/a1" x1={42} y1={40} x2={42} y2={50} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="dl/n1" x={8} y={50} w={68} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <T x={42} y={67} size={16} mono>
        step1
      </T>
      <SketchArrow seedKey="dl/a2" x1={42} y1={84} x2={42} y2={94} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="dl/n2" x={8} y={94} w={68} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <T x={42} y={111} size={16} mono>
        step2
      </T>
      <SketchArrow seedKey="dl/a3" x1={42} y1={128} x2={42} y2={138} stroke={INK} strokeWidth={1.5} />
      <SketchEllipse seedKey="dl/end" cx={42} cy={152} w={56} h={28} stroke={INK} strokeWidth={1.5} />
      <T x={42} y={152} size={16} mono>
        END
      </T>
      <SketchArrow seedKey="dl/feed" x1={80} y1={90} x2={146} y2={90} stroke={accent} strokeWidth={1.8} />
      <T x={113} y={72} mono fill={accent} weight={600}>
        debug
      </T>

      {/* the log */}
      <SketchRect seedKey="dl/panel" x={152} y={24} w={294} h={246} rounded stroke={on('events') ? accent : INK} strokeWidth={on('events') ? 2.8 : 1.7} />

      {on('payload') ? (
        <g>
          <SketchRect seedKey="dl/card" x={192} y={44} w={236} h={214} rounded stroke={accent} strokeWidth={2} />
          <Box x={206} y={54} w={100} h={30} label="task" colour={secondary} width={1.5} fill={secondary} mono size={16} />
          <T x={206} y={108} anchor="start" mono>
            name: step1
          </T>
          <T x={206} y={144} anchor="start" mono>
            input:
          </T>
          <T x={206} y={172} anchor="start" mono>
            {'{ steps: [] }'}
          </T>
          <T x={206} y={208} anchor="start" mono>
            triggers: [...]
          </T>
        </g>
      ) : (
        <g>
          {/* one column of the log per step: both events of a station share it */}
          <SketchPath seedKey="dl/g1" d="M182,46 V130" stroke={on('step') ? accent : MUTED} strokeWidth={on('step') ? 2.4 : 1.2} />
          <SketchPath seedKey="dl/g2" d="M182,154 V238" stroke={on('step') ? accent : MUTED} strokeWidth={on('step') ? 2.4 : 1.2} />
          <T x={168} y={88} mono size={18} fill={on('step') ? accent : MUTED} weight={600}>
            1
          </T>
          <T x={168} y={196} mono size={18} fill={on('step') ? accent : MUTED} weight={600}>
            2
          </T>
          {EVENTS.map((event, index) => {
            const type = event.type === 'task' ? secondary : accent;
            return (
              <g key={`${event.type}/${index}`}>
                <SketchRect seedKey={`dl/row/${index}`} x={192} y={event.top} w={236} h={40} rounded stroke={INK} strokeWidth={1.3} />
                <SketchRect
                  seedKey={`dl/type/${index}`}
                  x={202}
                  y={event.top + 6}
                  w={138}
                  h={28}
                  rounded
                  stroke={type}
                  strokeWidth={on('types') ? 3 : 1.4}
                  fill={type}
                  fillOpacity={on('types') ? 0.34 : 0}
                />
                <T x={271} y={event.top + 20} size={16} mono weight={700} fill={type}>
                  {event.type}
                </T>
                <T x={352} y={event.top + 20} anchor="start" mono>
                  {event.name}
                </T>
              </g>
            );
          })}
        </g>
      )}

      {on('count') ? (
        <T x={326} y={252} fill={bad} weight={600}>
          4 = 2 สถานี × 2
        </T>
      ) : null}
    </svg>
  );
}
