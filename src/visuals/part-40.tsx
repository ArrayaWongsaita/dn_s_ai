// Part 40's drawing: the kitchen floor plan of Part 37 (START, สถานี, แฟ้มออเดอร์, END),
// with the junction sign (ป้ายทางแยก) folding into the station itself: the station writes the
// folder (update) and picks the next station (goto) in one return.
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

export type CommandMapStep = 'split' | 'merged' | 'trace' | 'update' | 'goto' | 'ends' | 'noEnds' | 'twoRoads';

// One set of positions for every step, so the picture never jumps.
const START = { x: 6, y: 112, w: 36, h: 56 };
const ST = { x: 58, y: 100, w: 132, h: 84 };
const SIGN = { x: 208, y: 112, w: 78, h: 60 };
const FIN = { x: 302, y: 100, w: 108, h: 84 };
const AUD = { x: 292, y: 196, w: 88, h: 64 };
const TAB = { x: 58, y: 252, w: 118, h: 20 };
const FOLDER = { x: 58, y: 272, w: 350, h: 92 };
const END = { x: 426, y: 112, w: 36, h: 56 };
const WRITE_X = 121;
const READ_X = 247;
// Kept clear of the audit station below finish, so its box never sits on this arrow.
const FIN_WRITE_X = 390;

export function CommandMap({ step }: { step: CommandMapStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const split = step === 'split';
  const named = !split;
  const trace = step === 'trace';
  const litWrite = step === 'update' || trace;
  const litGoto = step === 'goto' || trace;
  const withEnds = step === 'ends' || step === 'noEnds';
  const badEnds = step === 'noEnds';
  const two = step === 'twoRoads';

  const writeLabel = trace ? 'เขียน 1' : split ? 'เขียนแฟ้ม' : 'update';
  const writeTone = trace ? accent : !named ? INK : litWrite ? accent : MUTED;
  const gotoTone = !named ? INK : litGoto ? accent : MUTED;

  return (
    <svg className="rs-figure" viewBox="0 0 480 400" role="img" aria-label="สถานี start เขียนแฟ้มออเดอร์แล้วเลือกสถานีถัดไปเอง แทนป้ายทางแยกของ Part 37" fontFamily="var(--rs-font)">
      {/* doors */}
      <SketchRect seedKey="cm/start" x={START.x} y={START.y} w={START.w} h={START.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={START.x} y={96} anchor="start" size={17} weight={700}>START</T>
      <SketchRect seedKey="cm/end" x={END.x} y={END.y} w={END.w} h={END.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={END.x + END.w / 2} y={96} size={17} weight={700}>END</T>
      <SketchArrow seedKey="cm/in" x1={START.x + START.w} y1={140} x2={ST.x - 2} y2={140} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="cm/out" x1={FIN.x + FIN.w} y1={140} x2={END.x - 2} y2={140} stroke={badEnds ? MUTED : INK} strokeWidth={1.8} dashed={badEnds} />

      {/* the station that does both jobs */}
      <SketchRect seedKey="cm/st" x={ST.x} y={ST.y} w={ST.w} h={ST.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={ST.x + ST.w / 2} y={124} size={18} weight={700}>start</T>
      <T x={ST.x + ST.w / 2} y={156} size={17} fill={MUTED}>สถานี</T>
      {named ? (
        <>
          <SketchRect seedKey="cm/tag" x={ST.x} y={52} w={96} h={28} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
          <T x={ST.x + 48} y={66} size={17} weight={700} fill={accent}>Command</T>
        </>
      ) : null}

      {/* ---------------- the junction sign of Part 37 ---------------- */}
      {split ? (
        <>
          <SketchRect seedKey="cm/sign" x={SIGN.x} y={SIGN.y} w={SIGN.w} h={SIGN.h} rounded stroke={INK} strokeWidth={1.8} />
          <T x={SIGN.x + SIGN.w / 2} y={142} size={17} weight={700}>router</T>
          <T x={SIGN.x + SIGN.w / 2 - 4} y={98} size={17}>ป้ายทางแยก</T>
          <SketchArrow seedKey="cm/sign/in" x1={ST.x + ST.w} y1={140} x2={SIGN.x - 2} y2={140} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="cm/sign/out" x1={SIGN.x + SIGN.w} y1={140} x2={FIN.x - 2} y2={140} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="cm/sign/read" x1={READ_X} y1={SIGN.y + SIGN.h} x2={READ_X} y2={FOLDER.y - 2} stroke={MUTED} strokeWidth={1.5} dashed />
          <T x={READ_X + 10} y={220} anchor="start" size={17} fill={MUTED}>อ่านแฟ้ม</T>
        </>
      ) : (
        <>
          {/* the sign is gone: the station points at the next station itself */}
          <SketchArrow
            seedKey="cm/goto"
            x1={ST.x + ST.w}
            y1={124}
            x2={badEnds ? 250 : FIN.x - 2}
            y2={124}
            stroke={badEnds ? danger : gotoTone}
            strokeWidth={litGoto || badEnds ? 2.4 : 1.8}
            dashed={badEnds}
          />
          <T x={240} y={104} size={17} mono fill={badEnds ? danger : gotoTone} weight={litGoto ? 600 : undefined}>goto</T>
        </>
      )}

      {/* both stations write the folder */}
      <SketchArrow seedKey="cm/write" x1={WRITE_X} y1={ST.y + ST.h} x2={WRITE_X} y2={TAB.y - 2} stroke={writeTone} strokeWidth={litWrite ? 2.4 : 1.8} />
      <T x={WRITE_X - 10} y={218} anchor="end" size={17} fill={writeTone} weight={litWrite ? 600 : undefined}>{writeLabel}</T>
      <SketchArrow seedKey="cm/write/fin" x1={FIN_WRITE_X} y1={FIN.y + FIN.h} x2={FIN_WRITE_X} y2={FOLDER.y - 2} stroke={badEnds ? MUTED : trace ? accent : INK} strokeWidth={trace ? 2.4 : 1.8} dashed={badEnds} />
      {trace ? <T x={FIN_WRITE_X - 10} y={220} anchor="end" size={17} fill={accent} weight={600}>1 + 10 = 11</T> : null}

      {/* the next station, and the station the extra edge also runs */}
      {station(FIN, 'finish', { danger: badEnds })}
      {two ? (
        <>
          <SketchArrow seedKey="cm/extra" x1={ST.x + ST.w} y1={168} x2={AUD.x - 2} y2={224} stroke={danger} strokeWidth={2} />
          <SketchRect seedKey="cm/aud" x={AUD.x} y={AUD.y} w={AUD.w} h={AUD.h} rounded stroke={danger} strokeWidth={2} />
          <T x={AUD.x + AUD.w / 2} y={214} size={18} weight={700} fill={danger}>audit</T>
          <T x={AUD.x + AUD.w / 2} y={240} size={17} fill={danger}>addEdge</T>
        </>
      ) : null}

      {/* ends: the destinations declared on addNode, in the place the sign used to hold */}
      {withEnds ? (
        <>
          <SketchRect seedKey="cm/plate" x={184} y={190} w={152} h={62} rounded stroke={badEnds ? danger : accent} strokeWidth={badEnds ? 2 : 2.4} fill={badEnds ? undefined : accent} />
          <T x={260} y={212} size={17} mono fill={badEnds ? danger : accent} weight={600}>ends:</T>
          <T x={260} y={238} size={17} mono fill={badEnds ? danger : accent}>{badEnds ? '[]' : '["finish"]'}</T>
        </>
      ) : null}
      {step === 'ends' ? <T x={FIN.x + FIN.w - 12} y={112} size={19} weight={700} fill={ok}>✓</T> : null}
      {badEnds ? <T x={264} y={124} size={20} weight={700} fill={danger}>✗</T> : null}

      {/* the order folder */}
      <SketchRect seedKey="cm/tab" x={TAB.x} y={TAB.y} w={TAB.w} h={TAB.h} rounded stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="cm/folder" x={FOLDER.x} y={FOLDER.y} w={FOLDER.w} h={FOLDER.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={FOLDER.x + 14} y={290} anchor="start" size={17} weight={700}>แฟ้มออเดอร์</T>
      <SketchLine seedKey="cm/rule" x1={FOLDER.x + 12} y1={306} x2={FOLDER.x + FOLDER.w - 12} y2={306} stroke={MUTED} strokeWidth={1} />
      <T x={FOLDER.x + 14} y={322} anchor="start" size={17} mono fill={MUTED}>value:</T>
      <T x={FOLDER.x + 92} y={322} anchor="start" size={17} mono fill={trace ? accent : INK} weight={trace ? 700 : undefined}>
        {trace || two ? '11' : '1'}
      </T>
      {two ? (
        <>
          <T x={FOLDER.x + 14} y={348} anchor="start" size={17} mono fill={MUTED}>seen:</T>
          <T x={FOLDER.x + 92} y={348} anchor="start" size={17} mono fill={danger}>'audit'</T>
        </>
      ) : null}
    </svg>
  );
}

/** One station box, with its name and what it is. */
function station(box: { x: number; y: number; w: number; h: number }, name: string, opts: { danger?: boolean } = {}) {
  const stroke = opts.danger ? roleColour('danger') : INK;
  return (
    <>
      <SketchRect seedKey={`cm/st/${name}`} x={box.x} y={box.y} w={box.w} h={box.h} rounded stroke={stroke} strokeWidth={1.8} dashed={opts.danger} />
      <T x={box.x + box.w / 2} y={opts.danger ? 124 : 124} size={18} weight={700} fill={opts.danger ? stroke : INK}>{name}</T>
      {opts.danger ? null : <T x={box.x + box.w / 2} y={156} size={17} fill={MUTED}>สถานี</T>}
    </>
  );
}
