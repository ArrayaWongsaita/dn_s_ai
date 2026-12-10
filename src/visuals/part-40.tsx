// Part 40's drawings: the floor plan of Part 37 with the junction sign folded into the station
// (StationMap), and the ends declaration that says which stations a Command may point at (Declare).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

/** A label. 480 wide shrinks to about 360 px on a phone, so 17 is the smallest size that stays readable there. */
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
      fontSize={Math.max(17, size)}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

function Svg({ label, height, children }: { label: string; height: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 480 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * StationMap: the station writes the folder and picks the next station
 * ------------------------------------------------------------------ */

export type StationMapStep = 'split' | 'one' | 'update' | 'goto' | 'trace';

// One set of positions for every step, so the picture never jumps.
const CARD = { x: 76, y: 6, w: 200, h: 76 };
const START = { x: 6, y: 110, w: 34, h: 56 };
const ST = { x: 64, y: 96, w: 130, h: 84 };
const SIGN = { x: 210, y: 96, w: 84, h: 84 };
const FIN = { x: 308, y: 96, w: 130, h: 84 };
const FOLDER = { x: 24, y: 232, w: 432, h: 86 };
const WX = 129;
const FX = 373;
const RX = 252;

export function StationMap({ step }: { step: StationMapStep }) {
  const accent = roleColour('accent');
  const split = step === 'split';
  const trace = step === 'trace';
  const litWrite = step === 'update' || trace;
  const litGoto = step === 'goto';
  const writeTone = litWrite ? accent : split ? INK : MUTED;
  const gotoTone = litGoto ? accent : step === 'update' ? MUTED : INK;
  const writeLabel = split ? 'เขียนแฟ้ม' : 'update';
  const chipUpdate = trace || step === 'one' || step === 'update' ? accent : MUTED;
  const chipGoto = trace || step === 'one' || step === 'goto' ? accent : MUTED;

  return (
    <Svg label="สถานี start เขียนแฟ้มออเดอร์แล้วเลือกสถานีถัดไปเอง แทนป้ายทางแยกของ Part 37" height={330}>
      {/* the leaf the station hands back */}
      {split ? null : (
        <>
          <SketchRect seedKey="p40/card" x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} rounded stroke={accent} strokeWidth={2} />
          <T x={CARD.x + 12} y={CARD.y + 20} anchor="start" fill={accent} weight={700}>
            Command
          </T>
          <SketchRect seedKey="p40/chip1" x={84} y={42} w={84} h={28} rounded stroke={chipUpdate} strokeWidth={1.6} fill={chipUpdate === accent ? accent : undefined} />
          <T x={126} y={56} mono fill={chipUpdate} weight={chipUpdate === accent ? 600 : undefined}>
            update
          </T>
          <SketchRect seedKey="p40/chip2" x={180} y={42} w={68} h={28} rounded stroke={chipGoto} strokeWidth={1.6} fill={chipGoto === accent ? accent : undefined} />
          <T x={214} y={56} mono fill={chipGoto} weight={chipGoto === accent ? 600 : undefined}>
            goto
          </T>
        </>
      )}

      {/* doors and stations */}
      <SketchRect seedKey="p40/start" x={START.x} y={START.y} w={START.w} h={START.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={START.x} y={92} anchor="start" size={16} weight={700}>
        START
      </T>
      <SketchArrow seedKey="p40/in" x1={START.x + START.w} y1={138} x2={ST.x - 2} y2={138} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="p40/st" x={ST.x} y={ST.y} w={ST.w} h={ST.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={ST.x + ST.w / 2} y={124} size={18} weight={700}>
        start
      </T>
      <T x={ST.x + ST.w / 2} y={152} fill={MUTED}>
        สถานี
      </T>

      <SketchRect seedKey="p40/fin" x={FIN.x} y={FIN.y} w={FIN.w} h={FIN.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={FIN.x + FIN.w / 2} y={124} size={18} weight={700}>
        finish
      </T>
      <T x={FIN.x + FIN.w / 2} y={152} fill={MUTED}>
        สถานี
      </T>

      {/* Part 37: the sign stands between the two stations and reads the folder */}
      {split ? (
        <>
          <SketchRect seedKey="p40/sign" x={SIGN.x} y={SIGN.y} w={SIGN.w} h={SIGN.h} rounded stroke={INK} strokeWidth={1.8} />
          <T x={SIGN.x + SIGN.w / 2} y={138} weight={700}>
            router
          </T>
          <T x={SIGN.x + SIGN.w / 2} y={78} size={16}>
            ป้ายทางแยก
          </T>
          <SketchArrow seedKey="p40/sign/in" x1={ST.x + ST.w} y1={138} x2={SIGN.x - 2} y2={138} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="p40/sign/out" x1={SIGN.x + SIGN.w} y1={138} x2={FIN.x - 2} y2={138} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="p40/sign/read" x1={RX} y1={FOLDER.y - 2} x2={RX} y2={SIGN.y + SIGN.h + 2} stroke={MUTED} strokeWidth={1.5} dashed />
          <T x={RX + 10} y={206} anchor="start" fill={MUTED}>
            อ่านแฟ้ม
          </T>
        </>
      ) : (
        <>
          <SketchArrow
            seedKey="p40/goto"
            x1={ST.x + ST.w}
            y1={138}
            x2={FIN.x - 2}
            y2={138}
            stroke={gotoTone}
            strokeWidth={litGoto ? 2.6 : 1.8}
          />
          <T x={251} y={118} mono fill={gotoTone} weight={litGoto ? 600 : undefined}>
            goto
          </T>
        </>
      )}

      {/* the station writes the folder */}
      <SketchArrow seedKey="p40/write" x1={WX} y1={ST.y + ST.h} x2={WX} y2={FOLDER.y - 2} stroke={writeTone} strokeWidth={litWrite ? 2.6 : 1.8} />
      {trace ? (
        <>
          <T x={119} y={206} anchor="end" fill={accent} weight={600}>
            เขียน 1
          </T>
          <SketchArrow seedKey="p40/write/fin" x1={FX} y1={FIN.y + FIN.h} x2={FX} y2={FOLDER.y - 2} stroke={accent} strokeWidth={2.6} />
          <T x={FX - 10} y={206} anchor="end" fill={accent} weight={600} mono>
            1 + 10 = 11
          </T>
        </>
      ) : (
        <T x={119} y={206} anchor="end" fill={writeTone} weight={litWrite ? 600 : undefined} mono={!split}>
          {writeLabel}
        </T>
      )}

      {/* the order folder */}
      <SketchRect seedKey="p40/folder" x={FOLDER.x} y={FOLDER.y} w={FOLDER.w} h={FOLDER.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={FOLDER.x + 14} y={252} anchor="start" weight={700}>
        แฟ้มออเดอร์
      </T>
      <SketchLine seedKey="p40/rule" x1={FOLDER.x + 12} y1={266} x2={FOLDER.x + FOLDER.w - 12} y2={266} stroke={MUTED} strokeWidth={1} />
      <T x={FOLDER.x + 14} y={286} anchor="start" mono fill={MUTED}>
        value:
      </T>
      <T x={112} y={286} anchor="start" mono fill={trace ? accent : INK} weight={trace ? 700 : undefined}>
        {trace ? '11' : '1'}
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ *
 * Declare: which stations a Command may point at, and where it is said
 * ------------------------------------------------------------------ */

export type DeclareStep = 'ends' | 'missing' | 'two';

const ST2 = { x: 24, y: 48, w: 140, h: 80 };
const FIN2 = { x: 316, y: 48, w: 140, h: 80 };
const AUD = { x: 316, y: 176, w: 140, h: 80 };
const PLATE = { x: 24, y: 184, w: 240, h: 52 };

export function Declare({ step }: { step: DeclareStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const missing = step === 'missing';
  const two = step === 'two';

  return (
    <Svg label={two ? 'สถานี start ที่มีทั้ง goto และ addEdge พาไปสองสถานี' : 'รายชื่อปลายทางที่ประกาศไว้ที่ addNode'} height={280}>
      {/* the station that returns the Command */}
      <SketchRect seedKey="p40/d/st" x={ST2.x} y={ST2.y} w={ST2.w} h={ST2.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={94} y={76} size={18} weight={700}>
        start
      </T>
      <T x={94} y={104} fill={MUTED}>
        สถานี
      </T>

      {/* the destination the Command points at */}
      <SketchRect
        seedKey="p40/d/fin"
        x={FIN2.x}
        y={FIN2.y}
        w={FIN2.w}
        h={FIN2.h}
        rounded
        stroke={missing ? danger : INK}
        strokeWidth={1.8}
        dashed={missing}
      />
      <T x={386} y={76} size={18} weight={700} fill={missing ? danger : INK}>
        finish
      </T>
      <T x={386} y={104} fill={MUTED}>
        สถานี
      </T>

      <SketchArrow
        seedKey="p40/d/goto"
        x1={ST2.x + ST2.w}
        y1={88}
        x2={FIN2.x - 2}
        y2={88}
        stroke={missing ? danger : INK}
        strokeWidth={1.8}
        dashed={missing}
      />
      <T x={240} y={70} mono weight={600}>
        goto
      </T>
      {missing ? (
        <T x={240} y={112} size={20} fill={danger} weight={700}>
          ✗
        </T>
      ) : null}

      {/* the third argument of addNode */}
      <SketchRect
        seedKey="p40/d/plate"
        x={PLATE.x}
        y={PLATE.y}
        w={PLATE.w}
        h={PLATE.h}
        rounded
        stroke={missing ? danger : accent}
        strokeWidth={2}
        fill={missing ? undefined : accent}
        dashed={missing}
      />
      {missing ? (
        <T x={144} y={210} fill={danger} weight={600}>
          ไม่ได้ประกาศ ends
        </T>
      ) : (
        <>
          <T x={144} y={210} mono fill={accent} weight={600}>
            &#123; ends: [&quot;finish&quot;] &#125;
          </T>
          {step === 'ends' ? (
            <T x={282} y={210} size={18} fill={ok} weight={700}>
              ✓
            </T>
          ) : null}
        </>
      )}
      <SketchLine seedKey="p40/d/link" x1={144} y1={PLATE.y - 2} x2={144} y2={ST2.y + ST2.h + 2} stroke={MUTED} strokeWidth={1.4} dashed />
      <T x={136} y={156} anchor="end" mono fill={MUTED}>
        addNode
      </T>

      {/* the other road, kept from Part 34 by mistake */}
      {two ? (
        <>
          <SketchRect seedKey="p40/d/aud" x={AUD.x} y={AUD.y} w={AUD.w} h={AUD.h} rounded stroke={danger} strokeWidth={2} />
          <T x={386} y={198} size={18} weight={700} fill={danger}>
            audit
          </T>
          <T x={386} y={226} fill={danger}>
            สถานี
          </T>
          <SketchArrow seedKey="p40/d/edge" x1={ST2.x + ST2.w} y1={120} x2={AUD.x - 2} y2={198} stroke={danger} strokeWidth={2} />
          <T x={176} y={110} anchor="start" mono fill={danger} weight={600}>
            addEdge
          </T>
        </>
      ) : null}
    </Svg>
  );
}
