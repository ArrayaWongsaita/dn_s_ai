// Part 65's drawing: one order slip, the gate (middleware) and the two kitchens (models).
// The same picture grows: single kitchen → two kitchens → the tier tag → the gate → the ceiling → the fallback.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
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

export type RouteStep = 'single' | 'two' | 'tag' | 'gate' | 'ceiling' | 'fallback';
export type RouteMark = 'slip' | 'tag' | 'gate' | 'kitchens';

export function RouteDesk({ step, highlight, bigNote, smallNote }: { step: RouteStep; highlight?: RouteMark; bigNote?: string; smallNote?: string }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const mark = (name: RouteMark) => highlight === name;
  const stroke = (name: RouteMark) => (mark(name) ? accent : INK);
  const width = (name: RouteMark) => (mark(name) ? 2.8 : 1.8);
  const tint = (name: RouteMark) => (mark(name) ? accent : undefined);

  const gated = step === 'gate' || step === 'ceiling' || step === 'fallback';
  const tagged = step === 'tag' || gated;
  const twoKitchens = step !== 'single' && step !== 'fallback';
  const ceiling = step === 'ceiling';
  const fallback = step === 'fallback';
  const smallLabel = smallNote ?? (step === 'two' ? 'โมเดลเล็ก' : ceiling ? 'maxTokens 40' : 'maxTokens 200');
  const bigLabel = bigNote ?? (step === 'two' ? 'โมเดลใหญ่' : 'llm');

  return (
    <svg className="rs-figure" viewBox="0 0 480 320" role="img" aria-label="ใบสั่งที่มีป้าย tier เดินผ่านด่านไปครัวเล็กหรือครัวใหญ่" fontFamily="var(--rs-font)">
      {/* ---- the order slip (our code) ---- */}
      <SketchRect seedKey="r/slip" x={14} y={56} w={120} h={104} rounded stroke={stroke('slip')} strokeWidth={width('slip')} fill={tint('slip')} />
      <T x={74} y={80} size={19} weight={600}>
        ใบสั่ง
      </T>
      <T x={74} y={110} mono>
        messages
      </T>
      <T x={74} y={138} size={18}>
        ถาม AI
      </T>

      {/* ---- the context card, where the tier tag lives ---- */}
      {tagged ? (
        <>
          <SketchLine seedKey="r/card-tie" x1={74} y1={160} x2={74} y2={176} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchRect seedKey="r/card" x={14} y={176} w={120} h={70} rounded stroke={stroke('tag')} strokeWidth={width('tag')} fill={tint('tag')} />
          <T x={74} y={197} fill={MUTED} mono>
            context
          </T>
          <T x={74} y={227} fill={mark('tag') ? accent : INK} weight={mark('tag') ? 700 : undefined}>
            tier: budget
          </T>
        </>
      ) : null}

      {/* ---- the gate: middleware / wrapModelCall ---- */}
      {gated ? (
        <>
          <T x={216} y={26} mono fill={mark('gate') ? accent : MUTED} weight={mark('gate') ? 700 : undefined}>
            wrapModelCall
          </T>
          <SketchRect seedKey="r/gate" x={156} y={56} w={120} h={104} rounded stroke={stroke('gate')} strokeWidth={width('gate')} fill={tint('gate')} />
          <T x={216} y={84} size={19} weight={600}>
            ด่าน
          </T>
          <T x={216} y={116} mono>
            middleware
          </T>
        </>
      ) : null}

      {/* ---- the arrows ---- */}
      {gated ? (
        <>
          <SketchArrow seedKey="r/a1" x1={136} y1={108} x2={154} y2={108} stroke={MUTED} strokeWidth={1.6} head={8} />
          <SketchArrow seedKey="r/a2" x1={278} y1={108} x2={297} y2={88} stroke={MUTED} strokeWidth={1.6} head={8} />
          {twoKitchens ? <SketchArrow seedKey="r/a3" x1={278} y1={108} x2={297} y2={222} stroke={MUTED} strokeWidth={1.6} head={8} /> : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="r/b1" x1={136} y1={108} x2={297} y2={88} stroke={MUTED} strokeWidth={1.6} head={8} />
          {twoKitchens ? <SketchArrow seedKey="r/b2" x1={136} y1={108} x2={297} y2={222} stroke={MUTED} strokeWidth={1.6} head={8} /> : null}
        </>
      )}

      {/* ---- the big kitchen ---- */}
      <SketchRect seedKey="r/big" x={300} y={48} w={164} h={70} rounded stroke={stroke('kitchens')} strokeWidth={width('kitchens')} fill={tint('kitchens')} />
      <T x={382} y={68} size={19} weight={600}>
        ครัวใหญ่
      </T>
      <T x={382} y={96} mono fill={fallback ? danger : INK} weight={fallback ? 700 : undefined}>
        {fallback ? 'ล่ม' : bigLabel}
      </T>

      {/* ---- the small kitchen, and its ceiling ---- */}
      {twoKitchens ? (
        <>
          {ceiling ? (
            <>
              <SketchLine seedKey="r/ceil" x1={296} y1={172} x2={468} y2={172} stroke={danger} strokeWidth={2.6} dashed />
              <T x={382} y={145} fill={danger} weight={700}>
                เพดาน 40 token
              </T>
            </>
          ) : null}
          <SketchRect seedKey="r/small" x={300} y={190} w={164} h={70} rounded stroke={stroke('kitchens')} strokeWidth={width('kitchens')} fill={tint('kitchens')} />
          <T x={382} y={210} size={19} weight={600}>
            ครัวเล็ก
          </T>
          <T x={382} y={238} mono>
            {smallLabel}
          </T>
        </>
      ) : null}

      {/* ---- the fallback kitchen ---- */}
      {fallback ? (
        <>
          <SketchArrow seedKey="r/a4" x1={382} y1={119} x2={382} y2={186} stroke={MUTED} strokeWidth={1.6} head={8} />
          <SketchRect seedKey="r/spare" x={300} y={190} w={164} h={70} rounded stroke={INK} strokeWidth={1.8} />
          <T x={382} y={210} size={19} weight={600}>
            ครัวสำรอง
          </T>
          <T x={382} y={238}>
            ลองตัวถัดไป
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** The five parts of the router as a vertical list: a `Flow` of five boxes is too small on a phone. */
export function PartStack({ steps }: { steps: string[] }) {
  const W = 360;
  const BOX = 44;
  const GAP = 18;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 8 + index * (BOX + GAP);
        return (
          <g key={index}>
            <SketchRect seedKey={`ps/${index}`} x={44} y={y} w={W - 58} h={BOX} rounded stroke={INK} strokeWidth={1.6} />
            <T x={26} y={y + BOX / 2} size={18} weight={700} fill={MUTED}>
              {index + 1}
            </T>
            <T x={44 + (W - 58) / 2} y={y + BOX / 2} size={16}>
              {step}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
