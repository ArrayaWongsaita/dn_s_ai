// Part 34's drawing: one order folder (state) travels the kitchen floor plan (graph)
// through a station (node) along arrows (edges), then is compiled and invoked.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type GraphMapStep = 'hidden' | 'route' | 'trace' | 'build' | 'compiled' | 'run' | 'noCompile' | 'wrongReturn' | 'wrongKey';
export type GraphMapMark = 'slip' | 'station' | 'arrows' | 'builder';

const FOLDER_X = 56;
const FOLDER_W = 368;

export function GraphMap({ step, highlight }: { step: GraphMapStep; highlight?: GraphMapMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  if (step === 'hidden') {
    return (
      <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label="agent ที่ใช้มาเป็นกรอบที่มีผัง graph อยู่ข้างใน" fontFamily="var(--rs-font)">
        <SketchRect seedKey="gm/hidden/agent" x={36} y={34} w={408} h={232} rounded stroke={INK} strokeWidth={2} />
        <T x={56} y={62} anchor="start" size={18} weight={700}>agent</T>
        <SketchRect seedKey="gm/hidden/graph" x={110} y={86} w={260} h={120} rounded stroke={MUTED} strokeWidth={1.6} dashed />
        <T x={240} y={108} size={17} fill={MUTED}>graph</T>
        <SketchArrow seedKey="gm/hidden/a1" x1={142} y1={148} x2={184} y2={148} stroke={MUTED} strokeWidth={1.6} />
        <SketchRect seedKey="gm/hidden/station" x={188} y={128} w={104} h={40} rounded stroke={MUTED} strokeWidth={1.6} />
        <T x={240} y={148} size={17} fill={MUTED}>upper</T>
        <SketchArrow seedKey="gm/hidden/a2" x1={296} y1={148} x2={338} y2={148} stroke={MUTED} strokeWidth={1.6} />
        <SketchRect seedKey="gm/hidden/state" x={180} y={170} w={120} h={28} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={240} y={184} size={17} fill={MUTED}>state</T>
        <T x={240} y={248} size={17} fill={MUTED}>LangGraph ข้างใน</T>
      </svg>
    );
  }

  const dashed = step === 'build' || step === 'noCompile';
  const showInput = step === 'trace' || step === 'run' || step === 'wrongReturn' || step === 'wrongKey';
  const showOutput = step === 'trace' || step === 'run';
  const stationDanger = step === 'wrongReturn' || step === 'wrongKey';
  const stationLit = highlight === 'station';
  const slipLit = highlight === 'slip';
  const arrowsLit = highlight === 'arrows';

  const stationStroke = stationDanger ? danger : stationLit ? accent : INK;
  const arrowStroke = arrowsLit ? accent : INK;
  const folderStroke = step === 'wrongKey' ? danger : slipLit ? accent : INK;
  const outputText = showOutput ? 'output: HELLO LANGGRAPH' : 'output: …';
  const inputText = showInput ? 'input: hello langgraph' : 'input: …';

  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="แฟ้มออเดอร์ state เดินจาก START ผ่านสถานี upper ไป END ตามลูกศร edge" fontFamily="var(--rs-font)">
      {/* doors */}
      <SketchRect seedKey="gm/start" x={14} y={64} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={37} y={48} size={17} weight={600}>START</T>
      <SketchRect seedKey="gm/end" x={420} y={64} w={46} h={56} rounded stroke={step === 'run' ? ok : INK} strokeWidth={step === 'run' ? 2.4 : 1.8} />
      <T x={443} y={48} size={17} weight={600}>END</T>

      {/* edges */}
      <SketchArrow seedKey="gm/e1" x1={62} y1={92} x2={172} y2={92} stroke={arrowStroke} strokeWidth={arrowsLit ? 2.6 : 1.8} dashed={dashed} />
      <SketchArrow seedKey="gm/e2" x1={308} y1={92} x2={416} y2={92} stroke={arrowStroke} strokeWidth={arrowsLit ? 2.6 : 1.8} dashed={dashed} />
      <T x={116} y={74} size={17} fill={arrowsLit ? accent : MUTED}>edge</T>

      {/* the station (node) */}
      <SketchRect
        seedKey="gm/station"
        x={176}
        y={52}
        w={128}
        h={80}
        rounded
        stroke={stationStroke}
        strokeWidth={stationDanger || stationLit ? 2.8 : 1.8}
        fill={stationLit ? accent : undefined}
        dashed={dashed}
      />
      <T x={240} y={80} size={18} weight={700} fill={stationDanger ? danger : INK}>upper</T>
      <T x={240} y={106} size={17} fill={stationDanger ? danger : MUTED}>node</T>

      {/* the folder (state) */}
      <SketchRect seedKey="gm/tab" x={FOLDER_X} y={184} w={96} h={18} rounded stroke={folderStroke} strokeWidth={1.6} />
      <SketchRect seedKey="gm/folder" x={FOLDER_X} y={194} w={FOLDER_W} h={94} rounded stroke={folderStroke} strokeWidth={slipLit ? 2.8 : 1.8} fill={slipLit ? accent : undefined} />
      <T x={70} y={212} anchor="start" size={17} weight={700}>state</T>
      <T x={70} y={242} anchor="start" size={17} mono fill={showInput ? INK : MUTED}>{inputText}</T>
      <T x={70} y={272} anchor="start" size={17} mono fill={step === 'wrongKey' || step === 'wrongReturn' ? danger : showOutput ? INK : MUTED}>{outputText}</T>

      {/* the station reads and writes the folder */}
      {step !== 'wrongReturn' ? (
        <>
          <SketchArrow seedKey="gm/readwrite" x1={240} y1={134} x2={240} y2={190} stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={228} y={162} anchor="end" size={17} fill={MUTED}>อ่าน / เขียน</T>
        </>
      ) : null}

      {/* invocation returns the folder */}
      {step === 'run' ? (
        <>
          <SketchArrow seedKey="gm/return" x1={441} y1={122} x2={430} y2={190} stroke={ok} strokeWidth={2.2} />
          <T x={420} y={164} anchor="end" size={17} fill={ok}>คืน state</T>
        </>
      ) : null}

      {/* build tag / compile stamp */}
      {step === 'build' ? (
        <>
          <SketchRect seedKey="gm/builder" x={150} y={6} w={180} h={32} rounded stroke={accent} strokeWidth={highlight === 'builder' ? 2.8 : 1.8} fill={highlight === 'builder' ? accent : undefined} />
          <T x={240} y={22} size={17} weight={600}>StateGraph builder</T>
        </>
      ) : null}
      {step === 'compiled' ? (
        <>
          <SketchRect seedKey="gm/compiled" x={170} y={6} w={140} h={32} rounded stroke={ok} strokeWidth={2} />
          <T x={240} y={22} size={17} weight={700} fill={ok}>compile ✓</T>
        </>
      ) : null}
      {step === 'noCompile' ? (
        <>
          <SketchRect seedKey="gm/nocompile" x={152} y={6} w={176} h={32} rounded stroke={danger} strokeWidth={2.2} />
          <T x={240} y={22} size={17} weight={700} fill={danger}>graph.invoke ✗</T>
        </>
      ) : null}

      {/* wrong return: the station hands back a string */}
      {step === 'wrongReturn' ? (
        <>
          <SketchRect seedKey="gm/string" x={48} y={132} w={112} h={50} rounded stroke={danger} strokeWidth={2} />
          <T x={104} y={148} size={17} fill={danger}>คืน string</T>
          <T x={104} y={168} size={17} mono fill={danger}>"HELLO…"</T>
          <SketchArrow seedKey="gm/string-arrow" x1={176} y1={158} x2={162} y2={158} stroke={danger} strokeWidth={2} />
        </>
      ) : null}

      {/* wrong key: the update sits outside the folder */}
      {step === 'wrongKey' ? (
        <T x={240} y={306} size={17} mono fill={danger}>result: "HELLO…"</T>
      ) : null}
    </svg>
  );
}

/** Five steps stacked top to bottom (a row is too small on a phone). */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 44;
  const GAP = 18;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`gm/st/${index}`} x={30} y={y} w={W - 60} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`gm/st/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.6} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
