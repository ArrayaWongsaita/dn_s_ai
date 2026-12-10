// Part 42's three drawings. Plan: a graph used as one station of a bigger graph, and the
// channels the two graphs share. Bridge: a parent station that calls the child graph and
// maps the state both ways. Modes: where the child's state is kept, and the three
// checkpointer choices it has when it compiles.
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
  // 460 units shrink to about 360 px on a phone: 16 reads at about 12.5 px, the smallest allowed.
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

// ---------------------------------------------------------------- Plan

/** The state as a folder: its tab, its title and the lines inside it. */
function Folder(props: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lit?: boolean;
  children?: ReactNode;
}) {
  const accent = roleColour('accent');
  const { x, y, w, h, title, lit, children } = props;
  return (
    <>
      <SketchRect
        seedKey={`plan/folder/${x}`}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.8}
        fill={lit ? accent : undefined}
      />
      <T x={x + 14} y={y + 20} anchor="start" weight={700} fill={lit ? accent : INK}>
        {title}
      </T>
      {children}
    </>
  );
}

export type PlanStep = 'plain' | 'copy' | 'box' | 'inner' | 'shared' | 'extra';

/**
 * The parent graph and its state folder. `plain` is a graph whose station is a function;
 * `copy` duplicates that station in the parent; `box` puts the whole compiled child graph in
 * its place; `inner` draws the child's own doors in; `shared` lights the one channel both
 * graphs write; `extra` splits the folder into the parent's view and the child's.
 */
export function Plan({ step }: { step: PlanStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const child = step === 'box' || step === 'inner' || step === 'shared' || step === 'extra';
  const inner = step === 'inner' || step === 'shared' || step === 'extra';
  const leaveFrom = child ? 392 : step === 'copy' ? 378 : 210;

  return (
    <Svg
      label={
        child
          ? 'กราฟแม่ที่มีกราฟลูกเป็นสถานีหนึ่ง และแฟ้ม state ที่ทั้งสองกราฟใช้ร่วมกัน'
          : 'กราฟหนึ่งใบกับสถานีของมัน และแฟ้ม state ของกราฟ'
      }
    >
      <T x={31} y={26} weight={600}>START</T>
      <SketchRect seedKey="plan/start-door" x={10} y={40} w={42} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <T x={429} y={26} weight={600}>END</T>
      <SketchRect seedKey="plan/end-door" x={408} y={40} w={42} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="plan/enter" x1={52} y1={64} x2={64} y2={64} stroke={INK} strokeWidth={1.8} head={9} />
      <SketchArrow seedKey="plan/leave" x1={leaveFrom} y1={64} x2={408} y2={64} stroke={INK} strokeWidth={1.8} head={9} />

      {step === 'plain' || step === 'copy' ? (
        <>
          <SketchRect seedKey="plan/station" x={64} y={32} w={146} h={64} rounded stroke={INK} strokeWidth={1.8} />
          <T x={137} y={54} size={18} weight={700}>sub</T>
          <T x={137} y={80} fill={muted}>สถานี</T>
          {step === 'copy' ? (
            <>
              <SketchArrow seedKey="plan/copy-arrow" x1={210} y1={64} x2={232} y2={64} stroke={INK} strokeWidth={1.8} head={9} />
              <SketchRect seedKey="plan/copy" x={232} y={32} w={146} h={64} rounded stroke={MUTED} strokeWidth={1.8} dashed />
              <T x={305} y={54} size={18} weight={700} fill={muted}>sub</T>
              <T x={305} y={80} fill={muted}>ก็อปมาอีกชุด</T>
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchRect seedKey="plan/p-start" x={64} y={32} w={82} h={64} rounded stroke={INK} strokeWidth={1.8} />
          <T x={105} y={54} size={18} weight={700}>start</T>
          <T x={105} y={80} fill={muted}>สถานี</T>
          <SketchArrow seedKey="plan/to-child" x1={146} y1={64} x2={158} y2={64} stroke={INK} strokeWidth={1.8} head={9} />

          <SketchRect seedKey="plan/child" x={158} y={12} w={234} h={112} rounded stroke={INK} strokeWidth={1.8} />
          {inner ? (
            <>
              <T x={170} y={30} anchor="start" weight={700}>กราฟลูก</T>
              <SketchRect seedKey="plan/c-start" x={170} y={44} w={52} h={40} rounded stroke={INK} strokeWidth={1.5} />
              <T x={196} y={64} weight={600}>START</T>
              <SketchArrow seedKey="plan/c-e1" x1={222} y1={64} x2={234} y2={64} stroke={INK} strokeWidth={1.5} head={8} />
              <SketchRect seedKey="plan/c-station" x={234} y={44} w={82} h={40} rounded stroke={INK} strokeWidth={1.6} />
              <T x={275} y={64} size={17} weight={700}>sub</T>
              <SketchArrow seedKey="plan/c-e2" x1={316} y1={64} x2={328} y2={64} stroke={INK} strokeWidth={1.5} head={8} />
              <SketchRect seedKey="plan/c-end" x={328} y={44} w={52} h={40} rounded stroke={INK} strokeWidth={1.5} />
              <T x={354} y={64} weight={600}>END</T>
            </>
          ) : (
            <>
              <T x={275} y={54} size={18} weight={700}>กราฟลูก</T>
              <T x={275} y={82} fill={muted}>กราฟที่ compile แล้ว</T>
            </>
          )}
        </>
      )}

      {step === 'extra' ? null : (
        <SketchArrow
          seedKey="plan/writes"
          x1={child ? 275 : 137}
          y1={child ? 124 : 96}
          x2={child ? 275 : 137}
          y2={166}
          stroke={MUTED}
          strokeWidth={1.5}
          head={9}
        />
      )}

      {step === 'extra' ? (
        <>
          <Folder x={24} y={170} w={196} h={112} title="แฟ้มของแม่">
            <T x={38} y={222} anchor="start" mono>foo: &quot;hello&quot;</T>
            <SketchRect seedKey="plan/no-bar" x={32} y={240} w={180} h={28} rounded stroke={danger} strokeWidth={1.4} dashed />
            <T x={122} y={254} fill={danger}>ไม่มี bar</T>
          </Folder>
          <Folder x={240} y={170} w={196} h={112} title="แฟ้มของลูก">
            <T x={254} y={222} anchor="start" mono>foo: &quot;hello&quot;</T>
            <T x={254} y={252} anchor="start" mono>bar: &quot;private&quot;</T>
          </Folder>
        </>
      ) : (
        <Folder x={60} y={170} w={340} h={112} title="แฟ้ม state" lit={step === 'shared'}>
          <T x={74} y={222} anchor="start" mono>
            {child ? 'foo: "hello → start → sub"' : step === 'copy' ? 'foo: "hello → sub → sub"' : 'foo: "hello → sub"'}
          </T>
          {step === 'shared' ? (
            <T x={74} y={252} anchor="start" fill={accent}>ช่องเดียวกันทั้งสองกราฟ</T>
          ) : child ? (
            <T x={74} y={252} anchor="start" fill={muted}>ช่อง foo ประกาศทั้งสองกราฟ</T>
          ) : null}
        </Folder>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------- Bridge

/** A state folder of the mapping picture: a title and its channel lines. */
function BridgeFolder(props: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: { text: string; mono?: boolean; fill?: string; danger?: boolean }[];
  lit?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const { x, y, w, h, title, lines, lit } = props;
  return (
    <>
      <SketchRect
        seedKey={`bridge/folder/${x}`}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.8}
        fill={lit ? accent : undefined}
      />
      <T x={x + 14} y={y + 20} anchor="start" weight={700}>{title}</T>
      {lines.map((line, index) => (
        <T
          key={line.text}
          x={x + 14}
          y={y + 46 + index * 30}
          anchor="start"
          mono={line.mono}
          fill={line.danger ? danger : line.fill ?? INK}
        >
          {line.text}
        </T>
      ))}
    </>
  );
}

export type BridgeStep = 'split' | 'call' | 'inout' | 'noout' | 'broken';

/**
 * The parent station that calls the child graph. `split` is the two schemas with no channel
 * in common; `call` adds the station that holds the child; `inout` lights the two mappings;
 * `noout` is the missing return; `broken` is the child added with no mapping at all.
 */
export function Bridge({ step }: { step: BridgeStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;

  if (step === 'split') {
    return (
      <Svg label="state ของกราฟแม่มีช่อง foo กับ result ส่วน state ของกราฟลูกมีช่อง bar ไม่มีชื่อช่องตรงกัน">
        <BridgeFolder
          x={24}
          y={40}
          w={196}
          h={180}
          title="แฟ้มของแม่"
          lines={[
            { text: 'foo: "hello"', mono: true },
            { text: 'result: ""', mono: true },
            { text: 'ParentState', fill: muted },
          ]}
        />
        <BridgeFolder
          x={240}
          y={40}
          w={196}
          h={180}
          title="แฟ้มของลูก"
          lines={[
            { text: 'bar: "hello"', mono: true },
            { text: 'SubState', fill: muted },
          ]}
        />
        <SketchLine seedKey="bridge/none" x1={220} y1={116} x2={240} y2={116} stroke={danger} strokeWidth={1.8} dashed />
        <T x={230} y={116} size={20} weight={700} fill={danger}>✗</T>
        <T x={230} y={252} fill={danger}>ไม่มีช่องชื่อตรงกัน</T>
      </Svg>
    );
  }

  const wrong = step === 'broken';
  const inLit = step === 'inout';
  const outLit = step === 'inout';
  const noOut = step === 'noout';

  return (
    <Svg
      label={
        wrong
          ? 'กราฟลูกถูกใส่เป็นสถานีตรง ๆ โดยไม่มีการแมป state'
          : 'สถานีของกราฟแม่ที่เรียกกราฟลูก แล้วแมป state เข้าและออก'
      }
    >
      <SketchRect seedKey="bridge/box" x={16} y={10} w={428} h={142} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.4 : 1.8} />
      <T x={30} y={30} anchor="start" weight={700} fill={wrong ? danger : INK}>
        {wrong ? 'สถานี child (ใส่กราฟลูกตรง ๆ)' : 'สถานี callSub ของกราฟแม่'}
      </T>
      <T x={230} y={56} fill={muted}>กราฟลูก</T>

      <SketchRect seedKey="bridge/c-start" x={74} y={78} w={56} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <T x={102} y={95} weight={600}>START</T>
      <SketchArrow seedKey="bridge/c-e1" x1={130} y1={95} x2={142} y2={95} stroke={INK} strokeWidth={1.5} head={8} />
      <SketchRect
        seedKey="bridge/c-station"
        x={142}
        y={70}
        w={140}
        h={50}
        rounded
        stroke={wrong ? danger : INK}
        strokeWidth={wrong ? 2.4 : 1.6}
      />
      <T x={212} y={95} size={18} weight={700} fill={wrong ? danger : INK}>upper</T>
      <SketchArrow seedKey="bridge/c-e2" x1={282} y1={95} x2={294} y2={95} stroke={INK} strokeWidth={1.5} head={8} />
      <SketchRect seedKey="bridge/c-end" x={294} y={78} w={56} h={34} rounded stroke={INK} strokeWidth={1.5} />
      <T x={322} y={95} weight={600}>END</T>
      {wrong ? <T x={230} y={134} fill={danger} mono>bar: undefined</T> : null}

      <BridgeFolder
        x={14}
        y={190}
        w={170}
        h={92}
        title="แฟ้มของแม่"
        lines={[
          { text: 'foo: "hello"', mono: true },
          { text: noOut || wrong || step === 'call' ? 'result: ""' : 'result: "HELLO"', mono: true, danger: noOut || wrong },
        ]}
      />
      <BridgeFolder
        x={276}
        y={190}
        w={170}
        h={92}
        title="แฟ้มของลูก"
        lines={[{ text: wrong ? 'bar: undefined' : 'bar: "hello"', mono: true, danger: wrong }]}
      />

      {wrong ? (
        <>
          <SketchLine seedKey="bridge/no-map" x1={184} y1={232} x2={276} y2={232} stroke={danger} strokeWidth={1.8} dashed />
          <T x={230} y={232} size={20} weight={700} fill={danger}>✗</T>
          <T x={230} y={304} fill={danger}>ไม่ได้แมปเลย</T>
        </>
      ) : (
        <>
          <SketchArrow
            seedKey="bridge/in"
            x1={184}
            y1={232}
            x2={276}
            y2={232}
            stroke={inLit ? accent : INK}
            strokeWidth={inLit ? 2.6 : 1.5}
          />
          <SketchArrow
            seedKey="bridge/out"
            x1={276}
            y1={268}
            x2={184}
            y2={268}
            stroke={noOut ? danger : outLit ? accent : INK}
            strokeWidth={noOut || outLit ? 2.6 : 1.5}
            dashed={noOut}
          />
          {step === 'call' ? null : <T x={230} y={250} weight={700} fill={inLit || outLit ? accent : INK}>แมป</T>}
          {noOut ? <T x={230} y={304} fill={danger}>ไม่ได้แมปออก</T> : null}
        </>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------- Modes

export type ModesStep = 'drawer' | 'cards' | 'false' | 'omit' | 'true' | 'rootError';

const MODES = [
  { key: 'false' as const, title: 'false', note: 'ไม่เก็บ' },
  { key: 'omit' as const, title: 'ไม่ระบุ', note: 'ชั่วคราว' },
  { key: 'true' as const, title: 'true', note: 'ยืมของแม่' },
];

/**
 * The counter child as a station, the parent's checkpointer beside it and the three choices.
 * Each step lights one choice and writes where the child's state goes, in the line under it.
 */
export function Modes({ step }: { step: ModesStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const cards = step !== 'drawer';
  const childUsesDrawer = step === 'true';
  const noDrawer = step === 'rootError';
  const slot = step === 'false' ? 'ไม่เก็บ state' : step === 'omit' ? 'เก็บชั่วคราว' : step === 'true' ? 'ลงลิ้นชักของแม่' : null;
  const slotColour = step === 'false' ? danger : step === 'true' ? accent : muted;

  return (
    <Svg label="กราฟลูกที่มีสถานี increment และ count ของตัวเอง กับ checkpointer ของกราฟแม่ และการ์ดสามแบบ false ไม่ระบุ true">
      <SketchRect seedKey="modes/child" x={14} y={12} w={280} h={150} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={32} anchor="start" weight={700}>กราฟลูก</T>
      <SketchRect seedKey="modes/c-start" x={34} y={64} w={52} h={32} rounded stroke={INK} strokeWidth={1.5} />
      <T x={60} y={80} weight={600}>START</T>
      <SketchArrow seedKey="modes/c-e1" x1={86} y1={80} x2={98} y2={80} stroke={INK} strokeWidth={1.5} head={8} />
      <SketchRect seedKey="modes/c-station" x={98} y={56} w={112} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <T x={154} y={80} size={17} weight={700}>increment</T>
      <SketchArrow seedKey="modes/c-e2" x1={210} y1={80} x2={222} y2={80} stroke={INK} strokeWidth={1.5} head={8} />
      <SketchRect seedKey="modes/c-end" x={222} y={64} w={52} h={32} rounded stroke={INK} strokeWidth={1.5} />
      <T x={248} y={80} weight={600}>END</T>
      <T x={154} y={138} mono fill={muted}>count: 1</T>

      {childUsesDrawer ? (
        <SketchArrow seedKey="modes/to-drawer" x1={294} y1={88} x2={304} y2={88} stroke={accent} strokeWidth={2.4} head={9} />
      ) : null}

      <SketchRect
        seedKey="modes/drawer"
        x={304}
        y={12}
        w={142}
        h={150}
        rounded
        stroke={noDrawer ? danger : childUsesDrawer ? accent : INK}
        strokeWidth={noDrawer || childUsesDrawer ? 2.6 : 1.9}
        fill={childUsesDrawer ? accent : undefined}
        dashed={noDrawer}
      />
      <T x={318} y={34} anchor="start" weight={700} fill={noDrawer ? danger : INK}>checkpointer</T>
      {noDrawer ? (
        <T x={375} y={92} size={17} fill={danger}>ไม่มี</T>
      ) : (
        <>
          <T x={318} y={62} anchor="start" fill={muted}>ลิ้นชักของแม่</T>
          <T x={318} y={88} anchor="start" mono>thread_id</T>
          {childUsesDrawer ? (
            <>
              <SketchRect seedKey="modes/card-count" x={312} y={104} w={126} h={30} rounded stroke={accent} strokeWidth={1.6} />
              <T x={375} y={119} mono>count: 2</T>
            </>
          ) : null}
        </>
      )}

      {slot ? (
        <>
          <SketchRect
            seedKey={`modes/slot/${step}`}
            x={44}
            y={168}
            w={220}
            h={32}
            rounded
            stroke={step === 'omit' || step === 'false' ? danger : accent}
            strokeWidth={1.6}
            dashed={step === 'omit' || step === 'false'}
          />
          <T x={154} y={184} fill={slotColour}>{slot}</T>
        </>
      ) : null}

      {cards
        ? MODES.map((mode, index) => {
            const x = 12 + index * 150;
            const lit = step === mode.key;
            const bad = noDrawer && mode.key === 'true';
            const stroke = bad ? danger : lit ? accent : INK;
            return (
              <g key={mode.key}>
                <SketchRect
                  seedKey={`modes/mode/${mode.key}`}
                  x={x}
                  y={216}
                  w={136}
                  h={64}
                  rounded
                  stroke={stroke}
                  strokeWidth={bad || lit ? 2.6 : 1.6}
                  fill={lit ? accent : undefined}
                />
                <T x={x + 68} y={238} size={17} weight={700} fill={bad ? danger : INK} mono={mode.key !== 'omit'}>
                  {mode.title}
                </T>
                <T x={x + 68} y={262} fill={bad ? danger : muted}>{mode.note}</T>
                {bad ? <T x={x + 118} y={238} size={18} weight={700} fill={danger}>✗</T> : null}
              </g>
            );
          })
        : null}

      {noDrawer ? <T x={380} y={304} fill={danger}>แม่ไม่มี checkpointer</T> : null}
    </Svg>
  );
}
