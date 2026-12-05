// Part 37's drawing: the straight kitchen floor plan of Part 34/35 grows a fork.
// One order folder (state) reaches a junction sign (router) that reads the folder and
// points at one station (node); the pathMap is the table that turns a path name into a station name.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type ForkStep = 'line' | 'fork' | 'trace5' | 'ask' | 'names' | 'writeX' | 'badName' | 'missingRow';
export type ForkMark = 'router' | 'table' | 'landing';

// The graph band: the doors, the sign, and two stations.
const START_X = 10;
const START_Y = 84;
const END_X = 422;
const ROUTER = { x: 78, y: 76, w: 112, h: 88 };
const ST_X = 250;
const ST_W = 150;
const ST_H = 76;
const BIG_Y = 32;
const SMALL_Y = 144;

export function Fork({ step, highlight }: { step: ForkStep; highlight?: ForkMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const withRouter = step === 'ask' || step === 'names' || step === 'writeX' || step === 'badName' || step === 'missingRow';
  const withTable = step === 'names' || step === 'missingRow';
  const badRouter = step === 'writeX';
  const badName = step === 'badName' || step === 'missingRow';
  const trace = step === 'trace5';
  const tableLit = highlight === 'table';
  const routerLit = highlight === 'router';

  const folderW = withTable ? 180 : 392;
  const bigName = badName ? 'large' : 'big';

  const station = (y: number, name: string, opts: { lit?: boolean; dead?: boolean; missing?: boolean } = {}) => {
    const { lit, dead, missing } = opts;
    const stroke = missing ? danger : lit ? accent : dead ? MUTED : INK;
    return (
      <>
        <SketchRect
          seedKey={`fk/st/${name}/${y}`}
          x={ST_X}
          y={y}
          w={ST_W}
          h={ST_H}
          rounded
          stroke={stroke}
          strokeWidth={lit || missing ? 2.6 : 1.8}
          fill={lit ? accent : undefined}
          dashed={missing || dead}
        />
        <T x={ST_X + ST_W / 2} y={y + 26} size={18} weight={700} fill={missing ? danger : dead ? MUTED : INK}>{name}</T>
        <T x={ST_X + ST_W / 2} y={y + 54} size={17} fill={missing ? danger : MUTED}>{dead ? 'ไม่วิ่ง' : 'สถานี'}</T>
      </>
    );
  };

  const folderRow = (y: number, label: string, value: string, opts: { lit?: boolean; bad?: boolean; muted?: boolean } = {}) => (
    <>
      <T x={58} y={y} anchor="start" size={17} mono fill={opts.bad ? danger : opts.lit ? accent : MUTED}>{label}</T>
      <T x={134} y={y} anchor="start" size={17} mono weight={opts.lit ? 600 : undefined} fill={opts.bad ? danger : opts.lit ? accent : opts.muted ? MUTED : INK}>{value}</T>
    </>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 480 400" role="img" aria-label="แฟ้มออเดอร์เดินจากประตู START มาถึงป้ายทางแยก ป้ายอ่านแฟ้มแล้วชี้ไปสถานีเดียว แล้วไปประตู END" fontFamily="var(--rs-font)">
      {/* doors */}
      <SketchRect seedKey="fk/start" x={START_X} y={START_Y} w={48} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={START_X + 24} y={68} size={17} weight={700}>START</T>
      <SketchRect seedKey="fk/end" x={END_X} y={START_Y} w={48} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={END_X + 24} y={68} size={17} weight={700}>END</T>

      {/* ---------------- the straight line of Part 34/35 ---------------- */}
      {step === 'line' ? (
        <>
          <SketchArrow seedKey="fk/line/a1" x1={58} y1={112} x2={82} y2={112} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="fk/line/s1" x={86} y={76} w={130} h={72} rounded stroke={INK} strokeWidth={1.8} />
          <T x={151} y={102} size={18} weight={700}>increment</T>
          <T x={151} y={130} size={17} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="fk/line/a2" x1={216} y1={112} x2={236} y2={112} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="fk/line/s2" x={240} y={76} w={130} h={72} rounded stroke={INK} strokeWidth={1.8} />
          <T x={305} y={102} size={18} weight={700}>addNote</T>
          <T x={305} y={130} size={17} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="fk/line/a3" x1={370} y1={112} x2={418} y2={112} stroke={INK} strokeWidth={1.8} />
          <T x={240} y={186} size={17} fill={MUTED}>ลูกศรตายตัว ทุกครั้ง</T>
        </>
      ) : null}

      {/* ---------------- the fork: the sign, or the plain split ---------------- */}
      {step !== 'line' ? (
        <>
          {withRouter ? (
            <>
              <SketchArrow seedKey="fk/ask/a0" x1={58} y1={112} x2={74} y2={112} stroke={badRouter ? danger : INK} strokeWidth={1.8} />
              <SketchRect
                seedKey="fk/router"
                x={ROUTER.x}
                y={ROUTER.y}
                w={ROUTER.w}
                h={ROUTER.h}
                rounded
                stroke={badRouter ? danger : routerLit ? accent : INK}
                strokeWidth={badRouter || routerLit ? 2.6 : 1.8}
                fill={routerLit ? accent : undefined}
              />
              {badRouter ? (
                <>
                  <T x={134} y={102} size={17} weight={700} fill={danger}>router</T>
                  <T x={134} y={138} size={17} mono fill={danger}>{'{ label }'}</T>
                </>
              ) : (
                <>
                  <T x={134} y={102} size={17} weight={700}>router</T>
                  <T x={134} y={138} size={17} fill={MUTED}>ป้ายทางแยก</T>
                </>
              )}
              <SketchArrow seedKey="fk/router/read" x1={134} y1={168} x2={134} y2={256} stroke={MUTED} strokeWidth={1.5} dashed />
              <T x={124} y={214} anchor="end" size={17} fill={MUTED}>อ่านแฟ้ม</T>
            </>
          ) : (
            <>
              <SketchArrow seedKey="fk/fork/a0" x1={58} y1={112} x2={126} y2={112} stroke={INK} strokeWidth={1.8} />
              <SketchEllipseDot x={134} y={112} stroke={INK} />
              {step === 'fork' ? <T x={134} y={54} size={17} weight={600}>ทางแยก</T> : null}
            </>
          )}

          {/* the two roads */}
          <SketchArrow
            seedKey="fk/road/big"
            x1={withRouter ? 190 : 140}
            y1={withRouter ? 96 : 106}
            x2={badName ? 240 : 246}
            y2={74}
            stroke={badName ? danger : INK}
            strokeWidth={badName ? 2 : 1.8}
            dashed={badName || badRouter}
          />
          <SketchArrow
            seedKey="fk/road/small"
            x1={withRouter ? 190 : 140}
            y1={withRouter ? 134 : 118}
            x2={246}
            y2={178}
            stroke={INK}
            strokeWidth={1.8}
            dashed={badRouter}
          />

          {station(BIG_Y, bigName, { missing: badName, dead: trace })}
          {station(SMALL_Y, 'small', { lit: trace })}

          <SketchArrow seedKey="fk/road/e-big" x1={ST_X + ST_W} y1={BIG_Y + 38} x2={END_X - 4} y2={100} stroke={badName ? MUTED : INK} strokeWidth={1.8} dashed={badName} />
          <SketchArrow seedKey="fk/road/e-small" x1={ST_X + ST_W} y1={SMALL_Y + 38} x2={END_X - 4} y2={140} stroke={INK} strokeWidth={1.8} />
        </>
      ) : null}

      {/* the trace: the road to big does not run */}
      {trace ? (
        <>
          <SketchArrow seedKey="fk/trace/write" x1={ST_X + ST_W / 2} y1={SMALL_Y + ST_H + 2} x2={ST_X + ST_W / 2} y2={254} stroke={accent} strokeWidth={2} />
          <T x={ST_X + ST_W / 2 + 10} y={236} anchor="start" size={17} fill={accent}>เขียน label</T>
        </>
      ) : null}

      {/* path names on the roads */}


      {/* a path name that no station carries */}
      {badName ? <T x={230} y={50} anchor="middle" size={20} weight={700} fill={danger}>✗</T> : null}

      {/* the router answered with a state update: no name, so nothing is picked up */}
      {badRouter ? <T x={216} y={112} size={28} weight={700} fill={danger}>✗</T> : null}

      {/* ---------------- the order folder, and the table ---------------- */}
      <SketchRect seedKey="fk/tab" x={44} y={242} w={withTable ? 96 : 118} h={20} rounded stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="fk/folder" x={44} y={262} w={folderW} h={110} rounded stroke={INK} strokeWidth={1.8} />
      <T x={58} y={276} anchor="start" size={17} weight={700}>แฟ้มออเดอร์</T>
      <SketchLine seedKey="fk/rule" x1={56} y1={302} x2={44 + folderW - 12} y2={302} stroke={MUTED} strokeWidth={1} />

      {step === 'line' ? (
        <>
          {folderRow(322, 'count:', '1', { lit: true })}
          {folderRow(348, 'note:', "'นับได้ 1 ครั้ง'")}
        </>
      ) : (
        <>
          {folderRow(322, 'value:', '5')}
          {folderRow(348, 'label:', trace ? "'ไม่เกิน 10'" : "''", { lit: trace, bad: step === 'badName', muted: !trace && step !== 'badName' })}
        </>
      )}
      {withTable ? (
        <>
          <SketchRect
            seedKey="fk/table"
            x={236}
            y={262}
            w={200}
            h={110}
            rounded
            stroke={badRouter ? danger : tableLit ? accent : INK}
            strokeWidth={badRouter || tableLit ? 2.6 : 1.8}
            fill={tableLit ? accent : undefined}
          />
          <T x={250} y={282} anchor="start" size={17} weight={700} fill={badRouter ? danger : INK}>pathMap</T>
          {step === 'missingRow' ? (
            <T x={250} y={316} anchor="start" size={17} mono fill={danger}>big → ?</T>
          ) : (
            <T x={250} y={316} anchor="start" size={17} mono>big → {bigName}</T>
          )}
          <T x={250} y={344} anchor="start" size={17} mono>small → small</T>
        </>
      ) : null}

      {/* both names land on a station */}
      {highlight === 'landing' ? (
        <>
          <T x={ST_X + ST_W - 14} y={BIG_Y + 14} size={19} weight={700} fill={ok}>✓</T>
          <T x={ST_X + ST_W - 14} y={SMALL_Y + 14} size={19} weight={700} fill={ok}>✓</T>
        </>
      ) : null}
    </svg>
  );
}

/** The tiny plus that marks the split before the sign is named. */
function SketchEllipseDot({ x, y, stroke }: { x: number; y: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`fk/dot/${x}/${y}/a`} x1={x - 6} y1={y} x2={x + 6} y2={y} stroke={stroke} strokeWidth={1.6} />
      <SketchLine seedKey={`fk/dot/${x}/${y}/b`} x1={x} y1={y - 6} x2={x} y2={y + 6} stroke={stroke} strokeWidth={1.6} />
    </>
  );
}

/** Part 37's second drawing: the same sign, in both places it can sit. */
export function SourcePick() {
  const accent = roleColour('accent');
  const row = (y: number, feeder: string, note: string, lit: boolean) => (
    <>
      <SketchRect seedKey={`sp/b/${y}`} x={12} y={y} w={112} h={50} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.8} fill={lit ? accent : undefined} />
      <T x={68} y={y + 25} size={17} weight={600}>{feeder}</T>
      <SketchArrow seedKey={`sp/a1/${y}`} x1={128} y1={y + 25} x2={152} y2={y + 25} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey={`sp/r/${y}`} x={156} y={y} w={112} h={50} rounded stroke={INK} strokeWidth={1.8} />
      <T x={212} y={y + 25} size={18} weight={700}>router</T>
      <SketchArrow seedKey={`sp/a2/${y}`} x1={272} y1={y + 25} x2={302} y2={y + 25} stroke={MUTED} strokeWidth={1.8} dashed />
      <T x={310} y={y + 25} anchor="start" size={18} fill={MUTED}>…</T>
      <T x={12} y={y + 72} anchor="start" size={17} fill={MUTED}>{note}</T>
    </>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 400 210" role="img" aria-label="ป้ายทางแยกวางหลังประตู START หรือหลังสถานีหนึ่งก็ได้" fontFamily="var(--rs-font)">
      {row(6, 'START', 'ถามตั้งแต่เปิดกราฟ (บทนี้)', true)}
      {row(110, 'สถานี a', 'ถามหลังสถานี a รันจบ', false)}
    </svg>
  );
}
