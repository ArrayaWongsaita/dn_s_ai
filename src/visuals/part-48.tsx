// Part 48's drawings: the five stream modes, the bell a station rings (custom),
// the lane where two modes arrive tagged, and the debug camera's event log.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchPath, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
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

function Chip(props: { x: number; y: number; w: number; h: number; label: string; colour: string; lit?: boolean; fill?: boolean; size?: number }) {
  const { x, y, w, h, label, colour, lit = false, fill = false, size = 17 } = props;
  return (
    <g>
      <SketchRect
        seedKey={`ch/${x}/${y}/${label}`}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={colour}
        strokeWidth={lit ? 2.8 : 1.6}
        fill={fill ? colour : undefined}
      />
      <T x={x + w / 2} y={y + h / 2} size={size} mono fill={lit ? INK : colour} weight={lit ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: the five stream modes on one board                         */
/* ------------------------------------------------------------------ */

const MODES = [
  { label: 'values', x: 18, y: 82, w: 132 },
  { label: 'updates', x: 164, y: 82, w: 132 },
  { label: 'messages', x: 310, y: 82, w: 132 },
  { label: 'custom', x: 50, y: 196, w: 170 },
  { label: 'debug', x: 240, y: 196, w: 170 },
];

export function ModeBoard({ lit }: { lit?: string[] }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const known = ['values', 'updates', 'messages'];
  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="ห้าโหมดของ streamMode: values updates messages custom debug" fontFamily="var(--rs-font)">
      <T x={16} y={18} anchor="start" mono weight={700}>
        streamMode
      </T>
      <T x={444} y={18} anchor="end" size={17} fill={MUTED}>
        Part 47
      </T>
      <T x={16} y={64} anchor="start" size={17} fill={secondary}>
        รู้แล้ว
      </T>
      <T x={16} y={178} anchor="start" size={17} fill={accent}>
        Part นี้
      </T>
      {MODES.map((m) => {
        const on = lit?.includes(m.label) ?? false;
        const colour = known.includes(m.label) ? secondary : accent;
        return (
          <g key={m.label}>
            <SketchRect
              seedKey={`mb/${m.label}`}
              x={m.x}
              y={m.y}
              w={m.w}
              h={62}
              rounded
              stroke={on ? colour : INK}
              strokeWidth={on ? 2.8 : 1.5}
              fill={on ? colour : undefined}
            />
            <T x={m.x + m.w / 2} y={m.y + 31} mono size={19} weight={on ? 700 : undefined}>
              {m.label}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* A vertical list of parts, for the "ต่อไป" intro slides               */
/* ------------------------------------------------------------------ */

export function PartStack({ steps }: { steps: string[] }) {
  const W = 360;
  const BOX = 50;
  const GAP = 18;
  const H = 22 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        return (
          <g key={step}>
            <SketchRect
              seedKey={`ps48/${index}`}
              x={8}
              y={y}
              w={W - 16}
              h={BOX}
              rounded
              stroke={index === 0 ? accent : INK}
              strokeWidth={index === 0 ? 2.2 : 1.6}
              fill={index === 0 ? accent : undefined}
            />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={index === 0 ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`ps48/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: a station rings its bell into the answer bowl              */
/* ------------------------------------------------------------------ */

export type WriterStep = 'need' | 'off' | 'on' | 'drop' | 'limit';

export function WriterDesk({
  step,
  highlight,
}: {
  step: WriterStep;
  highlight?: 'station' | 'gate' | 'chunks';
}) {
  const accent = roleColour('accent');
  const bad = roleColour('danger');
  const ok = roleColour('success');
  const busy = step === 'need';
  const switchedOff = step === 'off';
  const showChunks = step === 'on' || step === 'limit';
  const noBell = step === 'drop';
  const gate = highlight === 'gate';
  const station = highlight === 'station';
  const chunks = highlight === 'chunks';

  const bell = (x: number, lit: boolean) => (
    <g>
      <SketchRect
        seedKey={`wd/bell/${x}`}
        x={x}
        y={96}
        w={72}
        h={28}
        rounded
        stroke={noBell ? bad : lit ? accent : INK}
        strokeWidth={lit || noBell ? 2.6 : 1.5}
        fill={lit ? accent : undefined}
        dashed={noBell}
      />
      <T x={x + 36} y={110} size={17} mono fill={noBell ? bad : INK} weight={lit ? 600 : undefined}>
        writer
      </T>
    </g>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กราฟ step1 step2 ส่งข้อมูลผ่านสวิตช์ custom ลงชามคำตอบ" fontFamily="var(--rs-font)">
      {/* the graph */}
      <SketchEllipse seedKey="wd/start" cx={42} cy={54} w={64} h={30} stroke={INK} strokeWidth={1.6} />
      <T x={42} y={54} size={17} mono>
        START
      </T>
      <SketchArrow seedKey="wd/e1" x1={75} y1={54} x2={82} y2={54} stroke={INK} strokeWidth={1.5} />
      <SketchRect
        seedKey="wd/step1"
        x={84}
        y={22}
        w={120}
        h={64}
        rounded
        stroke={station ? accent : INK}
        strokeWidth={station ? 2.8 : 1.6}
        fill={station ? accent : undefined}
      />
      <T x={144} y={busy ? 42 : 54} size={18} mono>
        step1
      </T>
      {busy ? <T x={144} y={66} size={17} fill={MUTED}>กำลังทำงาน</T> : null}
      <SketchArrow seedKey="wd/e2" x1={205} y1={54} x2={222} y2={54} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="wd/step2" x={224} y={22} w={120} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={284} y={54} size={18} mono>
        step2
      </T>
      <SketchArrow seedKey="wd/e3" x1={345} y1={54} x2={355} y2={54} stroke={INK} strokeWidth={1.5} />
      <SketchEllipse seedKey="wd/end" cx={386} cy={54} w={58} h={30} stroke={INK} strokeWidth={1.6} />
      <T x={386} y={54} size={17} mono>
        END
      </T>
      {bell(108, !noBell && (step === 'on' || step === 'limit' || switchedOff))}
      {bell(264, !noBell && (step === 'on' || step === 'limit' || switchedOff))}

      {/* the wire down to the switch */}
      <SketchPath seedKey="wd/wire" d="M144,124 V138 H300 V150" stroke={INK} strokeWidth={1.5} />
      <SketchPath seedKey="wd/wire2" d="M300,124 V138" stroke={INK} strokeWidth={1.5} />

      {/* the switch */}
      <SketchRect
        seedKey="wd/switch"
        x={250}
        y={150}
        w={100}
        h={38}
        rounded
        stroke={switchedOff ? bad : gate ? accent : ok}
        strokeWidth={gate || switchedOff ? 2.8 : 1.8}
        dashed={switchedOff}
      />
      <T x={300} y={169} size={17} mono fill={switchedOff ? bad : INK} weight={gate ? 600 : undefined}>
        custom
      </T>
      {switchedOff ? (
        <T x={340} y={158} size={24} fill={bad} weight={700}>
          ✗
        </T>
      ) : null}
      {switchedOff ? (
        <g>
          <SketchRect seedKey="wd/stuck" x={364} y={146} w={72} h={30} rounded stroke={bad} strokeWidth={2} dashed />
          <T x={400} y={161} size={17} fill={bad} weight={600}>
            33%
          </T>
        </g>
      ) : null}
      <SketchArrow seedKey="wd/to-bowl" x1={300} y1={188} x2={300} y2={226} stroke={switchedOff ? bad : INK} strokeWidth={1.8} dashed={switchedOff} />

      {/* the answer bowl */}
      <SketchPath seedKey="wd/bowl" d="M240,230 H430 Q424,306 335,306 Q246,306 240,230 Z" stroke={INK} strokeWidth={1.8} fill={showChunks ? ok : undefined} fillOpacity={0.1} />
      <T x={232} y={216} anchor="end" size={18}>
        ชามคำตอบ
      </T>
      {showChunks ? (
        <g>
          <Chip x={282} y={242} w={110} h={24} label="33%" colour={ok} lit={chunks} />
          <Chip x={282} y={272} w={110} h={24} label="66%" colour={ok} lit={chunks} />
        </g>
      ) : (
        <T x={335} y={270} size={17} fill={MUTED}>
          ยังว่าง
        </T>
      )}

      {step === 'limit' ? (
        <g>
          <T x={18} y={96} size={17} anchor="start" fill={accent} weight={600}>
            กดเอง
          </T>
          <SketchArrow seedKey="wd/press" x1={62} y1={112} x2={104} y2={112} stroke={accent} strokeWidth={2} />
        </g>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: two lanes arrive tagged in one bowl                        */
/* ------------------------------------------------------------------ */

export function ModeLanes({ wrongRead = false, highlight }: { wrongRead?: boolean; highlight?: 'tag' | 'pair' }) {
  const accent = roleColour('accent');
  const bad = roleColour('danger');
  const secondary = roleColour('secondary');
  const ok = roleColour('success');
  const rows = [
    { y: 46, tag: 'custom', value: '33%', colour: accent },
    { y: 104, tag: 'updates', value: 'step1', colour: secondary },
    { y: 162, tag: 'custom', value: '66%', colour: accent },
    { y: 220, tag: 'updates', value: 'step2', colour: secondary },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="สองสาย custom และ updates รวมเป็นก้อนที่ติดป้ายโหมดลงชามคำตอบ" fontFamily="var(--rs-font)">
      <Chip x={16} y={52} w={128} h={44} label="custom" colour={accent} lit={highlight === 'tag'} />
      <Chip x={16} y={112} w={128} h={44} label="updates" colour={secondary} lit={highlight === 'tag'} />
      <T x={80} y={34} size={17} fill={MUTED}>
        สองโหมด
      </T>
      <SketchPath seedKey="ml/merge" d="M144,74 H198 Q220,74 220,94 V150" stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchPath seedKey="ml/merge2" d="M144,134 H198 Q220,134 220,150" stroke={MUTED} strokeWidth={1.6} dashed />
      <SketchArrow seedKey="ml/into" x1={220} y1={150} x2={244} y2={150} stroke={MUTED} strokeWidth={1.6} />

      {/* the bowl */}
      <SketchPath seedKey="ml/bowl" d="M232,34 H444 V240 Q444,292 338,292 Q232,292 232,240 V34 Z" stroke={INK} strokeWidth={1.8} />
      <T x={338} y={313} size={18}>
        ชามคำตอบ
      </T>

      {rows.map((row, index) => {
        const first = index === 0;
        return (
          <g key={row.tag + row.value}>
            <SketchRect
              seedKey={`ml/row/${index}`}
              x={256}
              y={row.y}
              w={168}
              h={44}
              rounded
              stroke={INK}
              strokeWidth={1.4}
              fill={row.tag === 'custom' ? accent : secondary}
              fillOpacity={0.1}
            />
            <SketchRect
              seedKey={`ml/tag/${index}`}
              x={256}
              y={row.y}
              w={80}
              h={44}
              rounded
              stroke={row.colour}
              strokeWidth={highlight === 'tag' ? 2.8 : 1.5}
              fill={row.colour}
            />
            <T x={296} y={row.y + 22} size={17} mono weight={600}>
              {row.tag}
            </T>
            <T x={368} y={row.y + 22} size={17} mono>
              {row.value}
            </T>
            {first && highlight === 'pair' ? (
              <g>
                <T x={296} y={36} size={17} fill={row.colour} weight={600}>
                  mode
                </T>
                <T x={368} y={36} size={17} fill={ok} weight={600}>
                  chunk
                </T>
              </g>
            ) : null}
            {first && wrongRead ? (
              <SketchRect seedKey="ml/wrong-box" x={252} y={48} w={172} h={52} rounded stroke={bad} strokeWidth={2.4} dashed />
            ) : null}
          </g>
        );
      })}

      {wrongRead ? (
        <g>
          <T x={330} y={16} size={17} fill={bad} weight={600}>
            chunk.progress = undefined
          </T>
          <SketchArrow seedKey="ml/wrong" x1={330} y1={26} x2={330} y2={44} stroke={bad} strokeWidth={2} />
        </g>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the debug camera and its event log                         */
/* ------------------------------------------------------------------ */

export type DebugStep = 'off' | 'on' | 'detail' | 'count' | 'huge';

const EVENT_ROWS = [
  { type: 'task', name: 'step1', detail: 'input' },
  { type: 'task_result', name: 'step1', detail: 'result' },
  { type: 'task', name: 'step2', detail: 'input' },
  { type: 'task_result', name: 'step2', detail: 'result' },
];

export function DebugCam({ step, highlight }: { step: DebugStep; highlight?: 'events' | 'types' | 'step' | 'payload' }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const bad = roleColour('danger');
  const muted = '#8a8a8a';
  const on = step !== 'off';
  const rowsY = [56, 112, 168, 224];
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กล้อง debug บันทึก event task และ task_result ของสองสถานี" fontFamily="var(--rs-font)">
      {/* graph on the left */}
      <SketchEllipse seedKey="dc/start" cx={52} cy={28} w={72} h={26} stroke={INK} strokeWidth={1.5} />
      <T x={52} y={28} size={17} mono>
        START
      </T>
      <SketchArrow seedKey="dc/a1" x1={52} y1={42} x2={52} y2={56} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="dc/n1" x={18} y={58} w={112} h={42} rounded stroke={INK} strokeWidth={1.5} />
      <T x={74} y={79} size={17} mono>
        step1
      </T>
      <SketchArrow seedKey="dc/a2" x1={52} y1={100} x2={52} y2={114} stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="dc/n2" x={18} y={116} w={112} h={42} rounded stroke={INK} strokeWidth={1.5} />
      <T x={74} y={137} size={17} mono>
        step2
      </T>
      <SketchArrow seedKey="dc/a3" x1={52} y1={158} x2={52} y2={172} stroke={INK} strokeWidth={1.5} />
      <SketchEllipse seedKey="dc/end" cx={52} cy={188} w={48} h={26} stroke={INK} strokeWidth={1.5} />
      <T x={52} y={188} size={17} mono>
        END
      </T>

      {/* camera */}
      <SketchRect seedKey="dc/cam" x={26} y={222} w={58} h={38} rounded stroke={on ? INK : muted} strokeWidth={1.8} dashed={!on} />
      <SketchEllipse seedKey="dc/lens" cx={55} cy={241} w={18} h={18} stroke={on ? accent : muted} strokeWidth={2} />
      <T x={55} y={276} size={17} mono fill={on ? INK : muted}>
        debug
      </T>
      <SketchPath seedKey="dc/beam" d="M86,241 H216" stroke={on ? accent : muted} strokeWidth={1.6} dashed />

      {/* the event panel */}
      <SketchRect
        seedKey="dc/panel"
        x={220}
        y={20}
        w={230}
        h={280}
        rounded
        stroke={highlight === 'events' ? accent : INK}
        strokeWidth={highlight === 'events' ? 2.8 : 1.6}
      />
      <T x={335} y={38} size={17} mono weight={700}>
        event
      </T>
      {!on ? (
        <T x={335} y={170} size={17} fill={muted}>
          ยังไม่เปิดกล้อง
        </T>
      ) : step === 'detail' ? (
        <g>
          <SketchRect seedKey="dc/detail-card" x={224} y={56} w={222} h={200} rounded stroke={accent} strokeWidth={2} />
          <Chip x={232} y={64} w={132} h={34} label="task" colour={secondary} fill />
          <T x={370} y={81} size={17} mono>
            step1
          </T>
          <T x={232} y={124} size={17} anchor="start" mono fill={MUTED}>
            name: step1
          </T>
          <T x={232} y={160} size={17} anchor="start" mono>
            input:
          </T>
          <T x={232} y={190} size={17} anchor="start" mono>
            {'{ steps: [] }'}
          </T>
          <T x={232} y={226} size={17} anchor="start" mono fill={MUTED}>
            triggers: [...]
          </T>
        </g>
      ) : (
        <g>
          {/* the two super-step groups */}
          <SketchPath seedKey="dc/g1" d="M214,53 V153" stroke={highlight === 'step' ? accent : MUTED} strokeWidth={highlight === 'step' ? 2.4 : 1.2} />
          <SketchPath seedKey="dc/g2" d="M214,165 V265" stroke={highlight === 'step' ? accent : MUTED} strokeWidth={highlight === 'step' ? 2.4 : 1.2} />
          <T x={202} y={103} size={18} mono fill={highlight === 'step' ? accent : MUTED} weight={600}>
            1
          </T>
          <T x={202} y={215} size={18} mono fill={highlight === 'step' ? accent : MUTED} weight={600}>
            2
          </T>
          {EVENT_ROWS.map((row, index) => {
            const y = rowsY[index];
            const isTask = row.type === 'task';
            const colour = isTask ? secondary : accent;
            const litType = highlight === 'types';
            return (
              <g key={row.type + index}>
                <SketchRect seedKey={`dc/row/${index}`} x={222} y={y} w={224} h={48} rounded stroke={INK} strokeWidth={1.2} />
                <SketchRect
                  seedKey={`dc/type/${index}`}
                  x={228}
                  y={y + 7}
                  w={132}
                  h={34}
                  rounded
                  stroke={colour}
                  strokeWidth={litType ? 2.6 : 1.4}
                  fill={colour}
                  fillOpacity={litType ? 1 : 0.12}
                />
                <T x={294} y={y + 24} size={17} mono weight={600} fill={litType ? INK : colour}>
                  {row.type}
                </T>
                <T x={364} y={y + 16} size={17} anchor="start" mono>
                  {row.name}
                </T>
                <T x={364} y={y + 37} size={17} anchor="start" mono fill={MUTED}>
                  {row.detail}
                </T>
              </g>
            );
          })}
        </g>
      )}
      {step === 'count' ? (
        <T x={335} y={316} size={17} fill={bad} weight={600}>
          4 event = 2 สถานี × 2
        </T>
      ) : null}
      {step === 'huge' ? (
        <T x={335} y={316} size={17} fill={bad} weight={600}>
          ข้อมูลภายใน · ไม่ใช่หน้าเว็บ
        </T>
      ) : null}
    </svg>
  );
}
