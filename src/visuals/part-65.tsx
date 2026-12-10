// Part 65's drawing: one order slip, the context card that carries the tier tag,
// the gate (middleware) and the two kitchens (models). The picture grows with `step`:
// single kitchen → two kitchens → the tier tag → the gate → the ceiling above the small kitchen.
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

export type RouteStep = 'single' | 'two' | 'tag' | 'gate' | 'ceiling';
export type RouteMark = 'tag' | 'gate' | 'small';

export function RouteDesk({
  step,
  highlight,
  bigNote = 'llm',
  smallNote,
  badge,
}: {
  step: RouteStep;
  highlight?: RouteMark;
  bigNote?: string;
  smallNote?: string;
  badge?: string;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const mark = (name: RouteMark) => highlight === name;
  const stroke = (name: RouteMark) => (mark(name) ? accent : INK);
  const width = (name: RouteMark) => (mark(name) ? 2.8 : 1.8);
  const tint = (name: RouteMark) => (mark(name) ? accent : undefined);

  const twoKitchens = step !== 'single';
  const tagged = step === 'tag' || step === 'gate' || step === 'ceiling';
  const gated = step === 'gate' || step === 'ceiling';
  const ceiling = step === 'ceiling';
  const small = smallNote ?? (ceiling ? 'maxTokens' : 'cheapModel');

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label={`ใบสั่ง การ์ด context ผ่านด่าน middleware ไปครัวใหญ่ ${bigNote} หรือครัวเล็ก ${small}`}
      fontFamily="var(--rs-font)"
    >
      {/* ---- the order slip (our code) ---- */}
      <SketchRect seedKey="r/slip" x={14} y={48} w={122} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <T x={75} y={70} size={18} weight={600}>
        ใบสั่ง
      </T>
      <T x={75} y={98} mono>
        messages
      </T>
      <T x={75} y={126}>ถาม AI</T>

      {/* ---- the context card, where the tier tag lives ---- */}
      {tagged ? (
        <>
          <SketchRect seedKey="r/card" x={14} y={168} w={122} h={66} rounded stroke={stroke('tag')} strokeWidth={width('tag')} fill={tint('tag')} />
          <T x={75} y={188} mono fill={MUTED}>
            context
          </T>
          <T x={75} y={216} fill={mark('tag') ? accent : INK} weight={mark('tag') ? 700 : undefined}>
            tier: budget
          </T>
        </>
      ) : null}

      {/* ---- the gate: middleware / wrapModelCall ---- */}
      {gated ? (
        <>
          <T x={218} y={32} mono fill={mark('gate') ? accent : MUTED} weight={mark('gate') ? 700 : undefined}>
            wrapModelCall
          </T>
          <SketchRect seedKey="r/gate" x={158} y={52} w={120} h={104} rounded stroke={stroke('gate')} strokeWidth={width('gate')} fill={tint('gate')} />
          <T x={218} y={78} size={18} weight={600}>
            ด่าน
          </T>
          <T x={218} y={108} mono>
            middleware
          </T>
        </>
      ) : null}

      {/* ---- the arrows ---- */}
      {gated ? (
        <>
          <SketchArrow seedKey="r/a1" x1={136} y1={100} x2={156} y2={100} stroke={MUTED} strokeWidth={1.6} head={8} />
          <SketchArrow seedKey="r/a2" x1={278} y1={104} x2={300} y2={86} stroke={MUTED} strokeWidth={1.6} head={8} />
          {twoKitchens ? <SketchArrow seedKey="r/a3" x1={278} y1={104} x2={300} y2={216} stroke={MUTED} strokeWidth={1.6} head={8} /> : null}
          <SketchArrow seedKey="r/a4" x1={136} y1={200} x2={156} y2={154} stroke={MUTED} strokeWidth={1.4} dashed head={8} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="r/b1" x1={136} y1={100} x2={300} y2={86} stroke={MUTED} strokeWidth={1.6} head={8} />
          {twoKitchens ? <SketchArrow seedKey="r/b2" x1={136} y1={100} x2={300} y2={216} stroke={MUTED} strokeWidth={1.6} head={8} /> : null}
          {tagged ? <SketchLine seedKey="r/b3" x1={75} y1={168} x2={75} y2={154} stroke={MUTED} strokeWidth={1.4} dashed /> : null}
        </>
      )}

      {/* ---- the big kitchen ---- */}
      <SketchRect seedKey="r/big" x={302} y={48} w={144} h={78} rounded stroke={INK} strokeWidth={1.8} />
      <T x={374} y={70} size={18} weight={600}>
        ครัวใหญ่
      </T>
      <T x={374} y={100} mono>
        {bigNote}
      </T>

      {/* ---- the small kitchen, and its ceiling ---- */}
      {twoKitchens ? (
        <>
          {ceiling ? (
            <>
              <SketchLine seedKey="r/ceil" x1={298} y1={166} x2={450} y2={166} stroke={danger} strokeWidth={2.4} dashed />
              <T x={374} y={148} fill={danger} weight={600}>
                เพดาน
              </T>
            </>
          ) : null}
          <SketchRect seedKey="r/small" x={302} y={178} w={144} h={78} rounded stroke={stroke('small')} strokeWidth={width('small')} fill={tint('small')} />
          <T x={374} y={200} size={18} weight={600}>
            ครัวเล็ก
          </T>
          <T x={374} y={230} mono>
            {small}
          </T>
        </>
      ) : null}

      {/* ---- the consequence of a ceiling that is too low ---- */}
      {badge ? (
        <T x={374} y={274} fill={danger} weight={700}>
          {badge}
        </T>
      ) : null}
    </svg>
  );
}
