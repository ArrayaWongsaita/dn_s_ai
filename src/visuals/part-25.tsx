// Part 25's drawings.
// Trip: one trip from our code through the counting gate to the kitchen (model); the tool runs in our code
// and is not counted. ThreadTable: several turns of one table (thread) share the count kept in the drawer.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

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

export type TripStep = 'loop' | 'whole' | 'call' | 'two' | 'run' | 'cut' | 'error';

function CounterCard({ mode, danger }: { mode: 'run' | 'used' | null; danger?: boolean }) {
  if (mode === null) return null;
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const colour = danger ? red : accent;
  const value = mode === 'used' ? '1 / 1' : '0 / 1';
  return (
    <>
      <SketchRect
        seedKey="trip/counter"
        x={180}
        y={12}
        w={122}
        h={64}
        rounded
        stroke={colour}
        strokeWidth={2.2}
        fill={colour}
      />
      <T x={241} y={33} size={17} fill={danger ? red : INK}>
        runLimit 1
      </T>
      <T x={241} y={61} size={22} weight={700} mono fill={danger ? red : INK}>
        {value}
      </T>
    </>
  );
}

/**
 * One trip through the gate. `call` counts one trip, `two` counts the second after the tool ran,
 * `run` shows the quota before the first trip, `cut` blocks the second trip after the tool ran,
 * `error` blocks it and ends the program.
 */
export function Trip({ step }: { step: TripStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const two = step === 'two' || step === 'cut' || step === 'error';
  const blocked = step === 'cut' || step === 'error';
  const failed = step === 'error';
  const counted = step === 'call' || step === 'two' || blocked;
  const card = step === 'run' ? 'run' : blocked ? 'used' : counted ? 'count' : null;
  const lane1 = two ? 124 : 145;
  const lane2 = 166;
  const toolValue = step === 'two' || step === 'cut' ? '5535' : 'รันในโค้ด';
  const counterValue = two ? '2' : '1';
  const numberX = blocked ? 294 : 310;

  return (
    <Svg
      label={
        step === 'loop'
          ? 'โค้ดเราส่งใบสั่งผ่านประตูนับไปครัว แล้ววนกลับมาส่งใหม่ได้อีก'
          : blocked
            ? 'การเรียกที่หนึ่งผ่านประตูไปครัว tool รันในโค้ด แต่การเรียกที่สองถูกตัด'
            : 'โค้ดเราส่ง messages ผ่านประตูนับไปครัว (model) ส่วน tool รันในโค้ดและไม่ถูกนับ'
      }
    >
      {card === 'count' ? (
        <>
          <SketchRect seedKey="trip/counter" x={180} y={12} w={122} h={64} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={241} y={33} size={17}>
            การเรียก
          </T>
          <T x={241} y={61} size={22} weight={700} mono>
            {counterValue}
          </T>
        </>
      ) : (
        <CounterCard mode={card as 'run' | 'used' | null} danger={failed} />
      )}

      {/* the loop back to the code */}
      {step === 'loop' ? (
        <>
          <SketchLine seedKey="trip/loop/up" x1={393} y1={110} x2={393} y2={84} stroke={MUTED} dashed />
          <SketchLine seedKey="trip/loop/across" x1={393} y1={84} x2={68} y2={84} stroke={MUTED} dashed />
          <SketchArrow seedKey="trip/loop/down" x1={68} y1={84} x2={68} y2={108} stroke={MUTED} dashed />
          <T x={230} y={68} fill={MUTED}>
            วนอีกรอบ
          </T>
        </>
      ) : null}

      <SketchRect
        seedKey="trip/code"
        x={14}
        y={112}
        w={108}
        h={66}
        rounded
        stroke={failed ? danger : INK}
        strokeWidth={failed ? 2.4 : 1.8}
        dashed={failed}
      />
      <T x={68} y={134} size={19} weight={700}>
        โค้ดเรา
      </T>
      <T x={68} y={162} fill={failed ? danger : MUTED}>
        {failed ? 'โปรแกรมจบ' : 'agent'}
      </T>

      <SketchRect seedKey="trip/kitchen" x={340} y={112} w={106} h={66} rounded stroke={INK} strokeWidth={1.8} />
      <T x={393} y={134} size={19} weight={700}>
        ครัว
      </T>
      <T x={393} y={162} fill={MUTED}>
        model
      </T>

      {/* the gate that counts each trip */}
      <SketchRect
        seedKey="trip/gate"
        x={222}
        y={120}
        w={34}
        h={50}
        rounded
        stroke={failed ? danger : blocked ? accent : INK}
        strokeWidth={2.2}
      />
      <T x={239} y={94} fill={failed ? danger : MUTED}>
        ประตูนับ
      </T>

      <SketchArrow seedKey="trip/in" x1={122} y1={145} x2={220} y2={145} stroke={INK} strokeWidth={1.9} />

      {/* one lane, or two lanes when the question needs the tool */}
      {two ? (
        <>
          <T x={numberX} y={112} size={16} fill={MUTED}>
            1
          </T>
          <T x={numberX} y={154} size={16} fill={blocked ? danger : MUTED}>
            2
          </T>
        </>
      ) : null}

      <SketchArrow
        seedKey="trip/out1"
        x1={256}
        y1={lane1}
        x2={338}
        y2={lane1}
        stroke={blocked ? success : INK}
        strokeWidth={blocked ? 2.2 : 1.9}
      />

      {two ? (
        <>
          <SketchArrow
            seedKey="trip/out2"
            x1={256}
            y1={lane2}
            x2={blocked ? 312 : 338}
            y2={lane2}
            stroke={blocked ? danger : INK}
            strokeWidth={blocked ? 2.4 : 1.9}
          />
          {blocked ? (
            <>
              <SketchLine seedKey="trip/x1" x1={317} y1={lane2 - 10} x2={331} y2={lane2 + 10} stroke={danger} strokeWidth={2.6} />
              <SketchLine seedKey="trip/x2" x1={331} y1={lane2 - 10} x2={317} y2={lane2 + 10} stroke={danger} strokeWidth={2.6} />
            </>
          ) : null}
        </>
      ) : null}

      {/* the tool runs in our code: the dashed path says it is not a trip to the kitchen */}
      <SketchLine seedKey="trip/tool/down" x1={54} y1={178} x2={54} y2={279} stroke={MUTED} dashed />
      <SketchArrow seedKey="trip/tool/in" x1={54} y1={279} x2={156} y2={279} stroke={MUTED} dashed />
      <T x={105} y={263} fill={MUTED}>
        รันเอง
      </T>
      <SketchRect seedKey="trip/tool" x={160} y={250} w={144} h={58} rounded stroke={INK} strokeWidth={1.7} />
      <T x={232} y={270} size={19} weight={700}>
        tool
      </T>
      <T x={232} y={296} mono={step === 'two' || step === 'cut'}>
        {toolValue}
      </T>
      <T x={232} y={234} fill={MUTED}>
        ไม่นับ
      </T>
    </Svg>
  );
}

export type ThreadStep = 'table' | 'count' | 'nocheck';

/** Two turns of one table and the drawer that keeps their shared count. */
export function ThreadTable({ step }: { step: ThreadStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const missing = step === 'nocheck';
  const counted = step === 'count' || step === 'table';
  const threadCount = missing ? 'thread 0 / 2' : 'thread 1 / 2';
  const secondCount = missing ? 'thread 0 / 2' : 'thread 2 / 2';

  return (
    <Svg
      label={
        missing
          ? 'โต๊ะ A สองเทิร์น ลิ้นชักไม่มี checkpointer เพดาน threadLimit จึงไม่นับข้ามเทิร์น'
          : 'โต๊ะ A สองเทิร์นใช้ thread_id เดียวกัน ยอดการเรียกถูกนับรวมในลิ้นชัก'
      }
    >
      <T x={20} y={26} size={20} weight={700} anchor="start">
        โต๊ะ A
      </T>
      <T x={20} y={50} fill={MUTED} anchor="start">
        thread_id เดียวกัน
      </T>

      <SketchRect
        seedKey="thread/slip1"
        x={16}
        y={72}
        w={180}
        h={98}
        rounded
        stroke={missing ? danger : accent}
        strokeWidth={2}
        fill={missing ? undefined : accent}
      />
      <T x={32} y={96} weight={700} anchor="start">
        เทิร์น 1
      </T>
      <T x={32} y={126} fill={success} anchor="start">
        run 1 / 1
      </T>
      <T x={32} y={156} fill={missing ? danger : accent} anchor="start" mono>
        {threadCount}
      </T>

      <SketchRect
        seedKey="thread/slip2"
        x={16}
        y={184}
        w={180}
        h={98}
        rounded
        stroke={missing ? danger : accent}
        strokeWidth={2}
        fill={missing ? undefined : accent}
      />
      <T x={32} y={208} weight={700} anchor="start">
        เทิร์น 2
      </T>
      <T x={32} y={238} fill={success} anchor="start">
        run 1 / 1
      </T>
      <T x={32} y={268} fill={missing ? danger : accent} anchor="start" mono>
        {secondCount}
      </T>

      <SketchLine seedKey="thread/join1" x1={196} y1={124} x2={250} y2={124} stroke={missing ? danger : MUTED} dashed />
      <SketchLine seedKey="thread/join2" x1={196} y1={236} x2={250} y2={236} stroke={missing ? danger : MUTED} dashed />
      <SketchLine seedKey="thread/join3" x1={250} y1={124} x2={250} y2={236} stroke={missing ? danger : MUTED} dashed />
      <SketchArrow seedKey="thread/join4" x1={250} y1={177} x2={296} y2={177} stroke={missing ? danger : accent} strokeWidth={2.2} />
      <T x={272} y={158} fill={missing ? danger : accent}>
        {missing ? 'ไม่นับ' : 'นับ'}
      </T>

      {step !== 'table' ? (
        <>
          <SketchRect
            seedKey="thread/counter"
            x={300}
            y={24}
            w={148}
            h={64}
            rounded
            stroke={missing ? danger : accent}
            strokeWidth={2.2}
            fill={missing ? undefined : accent}
          />
          <T x={374} y={45} fill={missing ? danger : INK}>
            threadLimit 2
          </T>
          <T x={374} y={73} size={22} weight={700} mono fill={missing ? danger : INK}>
            {missing ? '0 / 2' : '2 / 2'}
          </T>
        </>
      ) : null}

      <SketchRect
        seedKey="thread/drawer"
        x={300}
        y={104}
        w={148}
        h={146}
        rounded
        stroke={missing ? danger : counted ? accent : INK}
        strokeWidth={missing || counted ? 2.3 : 1.8}
        fill={missing ? undefined : accent}
        dashed={missing}
      />
      <T x={374} y={138} size={19} weight={700}>
        ลิ้นชัก
      </T>
      {missing ? (
        <>
          <T x={374} y={168} fill={danger}>
            ไม่มี
          </T>
          <T x={374} y={196} fill={danger} mono>
            checkpointer
          </T>
          <T x={374} y={224} fill={danger}>
            เพดานไม่นับ
          </T>
        </>
      ) : (
        <>
          <T x={374} y={170} fill={MUTED}>
            checkpointer
          </T>
          <T x={374} y={202} fill={MUTED} mono>
            thread_id A
          </T>
        </>
      )}
    </Svg>
  );
}
