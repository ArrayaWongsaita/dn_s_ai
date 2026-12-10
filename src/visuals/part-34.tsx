// Part 34's drawings.
// AgentFrame: the agent we have been calling since Part 15 — a box drawn around the graph LangChain assembled for us.
// GraphMap: the one picture that grows through the Part. START -> node `upper` -> END, with the state folder under
// the node, which reads it and writes it back. A step only adds a tag or a mark; the boxes never move.
// Labels are 17 units in a 480-wide viewBox: 12 px or more on a phone.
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

/** The agent we have used: the graph is inside it, put there by LangChain. */
export function AgentFrame() {
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="กรอบ agent ที่ข้างในมีกราฟ START ไป node ไป END และมีแฟ้ม state ที่เก็บ messages"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="af/agent" x={14} y={14} w={452} h={302} rounded stroke={INK} strokeWidth={2} />
      <T x={34} y={40} anchor="start" size={19} weight={700}>agent</T>

      <SketchRect seedKey="af/graph" x={34} y={62} w={412} h={146} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <T x={46} y={184} anchor="start" size={17} fill={MUTED}>กราฟ</T>

      <T x={77} y={86} size={17}>START</T>
      <SketchRect seedKey="af/start" x={54} y={100} w={46} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="af/a1" x1={104} y1={124} x2={166} y2={124} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="af/node" x={170} y={92} w={140} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={240} y={124} size={19} weight={700}>node</T>
      <SketchArrow seedKey="af/a2" x1={314} y1={124} x2={376} y2={124} stroke={INK} strokeWidth={1.6} />
      <T x={403} y={86} size={17}>END</T>
      <SketchRect seedKey="af/end" x={380} y={100} w={46} h={48} rounded stroke={INK} strokeWidth={1.6} />

      <SketchRect seedKey="af/tab" x={56} y={222} w={92} h={16} rounded stroke={INK} strokeWidth={1.4} />
      <SketchRect seedKey="af/state" x={56} y={234} w={368} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={70} y={258} anchor="start" size={17} weight={700}>state</T>
      <T x={70} y={284} anchor="start" size={17} mono>messages</T>
      <T x={170} y={284} anchor="start" size={17} mono fill={MUTED}>[ … ]</T>
    </svg>
  );
}

export type GraphMapStep = 'path' | 'build' | 'compiled' | 'run' | 'noCompile' | 'wrongReturn' | 'wrongKey';
export type GraphMapMark = 'slip' | 'station' | 'arrows' | 'builder';

const FOLDER_X = 56;
const FOLDER_W = 368;
const ROW_IN = 250;
const ROW_OUT = 284;
const STATION = { x: 172, y: 74, w: 138, h: 76 };

export function GraphMap({ step, highlight }: { step: GraphMapStep; highlight?: GraphMapMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const dashed = step === 'build' || step === 'noCompile';
  const filled = step === 'run';
  const broken = step === 'wrongReturn' || step === 'wrongKey';
  const litSlip = highlight === 'slip';
  const litStation = highlight === 'station' || highlight === 'builder';
  const litArrows = highlight === 'arrows';

  const folderStroke = litSlip ? accent : INK;
  const folderWidth = litSlip ? 2.8 : 1.8;
  const stationStroke = broken ? danger : litStation ? accent : INK;
  const stationWidth = broken || litStation ? 2.6 : 1.8;
  const arrowStroke = litArrows ? accent : INK;
  const arrowWidth = litArrows ? 2.6 : 1.8;

  const input = filled ? 'hello langgraph' : '…';
  const output = filled ? 'HELLO LANGGRAPH' : step === 'wrongKey' ? '—' : '…';

  const said: Record<GraphMapStep, string> = {
    path: 'กราฟของ Part 34: ประตู START ลูกศร edge เข้าสถานี upper แล้วออกประตู END แฟ้ม state อยู่ใต้สถานีที่อ่านและเขียนมัน',
    build: 'กราฟที่ยังเป็น builder: ผังยังเป็นเส้นประ ยังรันไม่ได้',
    compiled: 'กราฟที่ compile แล้ว: ผังแข็งเป็นของจริงและเรียก invoke ได้',
    run: 'invoke พาแฟ้ม state เข้าประตู START ผ่านสถานี upper แล้วคืนแฟ้มทั้งใบออกมา',
    noCompile: 'เรียก invoke บน builder ที่ยังไม่ compile: ยังเป็นเส้นประและไม่มีเมธอด invoke',
    wrongReturn: 'สถานีคืน string ออกมา แทนที่จะคืน object ของช่องในแฟ้ม',
    wrongKey: 'สถานีคืน { result } ซึ่งแฟ้มไม่มีช่องชื่อนั้น ค่าจึงไม่ถูกเขียนลงช่อง output',
  };

  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={said[step]} fontFamily="var(--rs-font)">
      {/* the tag above: which state the drawing is in */}
      {step === 'build' ? (
        <>
          <SketchRect seedKey="gm/builder" x={150} y={10} w={180} h={30} rounded stroke={accent} strokeWidth={litStation ? 2.8 : 1.8} fill={litStation ? accent : undefined} />
          <T x={240} y={25} size={17} weight={600}>StateGraph builder</T>
        </>
      ) : null}
      {step === 'compiled' ? (
        <>
          <SketchRect seedKey="gm/compiled" x={160} y={10} w={160} h={30} rounded stroke={ok} strokeWidth={2} />
          <T x={240} y={25} size={17} weight={700} fill={ok}>compile ✓</T>
        </>
      ) : null}
      {step === 'noCompile' ? (
        <>
          <SketchRect seedKey="gm/nocompile" x={150} y={10} w={180} h={30} rounded stroke={danger} strokeWidth={2.2} />
          <T x={240} y={25} size={17} weight={700} fill={danger}>graph.invoke ✗</T>
        </>
      ) : null}
      {step === 'run' ? (
        <>
          <SketchRect seedKey="gm/result" x={118} y={10} w={244} h={30} rounded stroke={ok} strokeWidth={2} />
          <T x={240} y={25} size={17} weight={600} fill={ok}>invoke คืน state ทั้งก้อน</T>
        </>
      ) : null}

      {/* the two doors */}
      <T x={33} y={66} size={17} weight={700}>START</T>
      <SketchRect seedKey="gm/start" x={10} y={84} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={447} y={66} size={17} weight={700}>END</T>
      <SketchRect seedKey="gm/end" x={424} y={84} w={46} h={56} rounded stroke={filled ? ok : INK} strokeWidth={filled ? 2.4 : 1.8} />

      {/* the edges */}
      <SketchArrow seedKey="gm/e1" x1={58} y1={112} x2={168} y2={112} stroke={arrowStroke} strokeWidth={arrowWidth} dashed={dashed} />
      <SketchArrow seedKey="gm/e2" x1={314} y1={112} x2={420} y2={112} stroke={arrowStroke} strokeWidth={arrowWidth} dashed={dashed} />
      <T x={113} y={88} size={17} fill={MUTED}>edge</T>

      {/* the one station: a node */}
      <SketchRect
        seedKey="gm/station"
        x={STATION.x}
        y={STATION.y}
        w={STATION.w}
        h={STATION.h}
        rounded
        stroke={stationStroke}
        strokeWidth={stationWidth}
        fill={litStation ? accent : undefined}
        dashed={dashed}
      />
      <T x={241} y={96} size={19} weight={700} fill={broken ? danger : INK}>upper</T>
      <T x={241} y={128} size={17} fill={broken ? danger : MUTED}>node</T>

      {/* the station reads the folder and writes its update back */}
      {broken ? null : (
        <>
          <SketchArrow seedKey="gm/rw" x1={241} y1={152} x2={241} y2={190} stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={253} y={167} anchor="start" size={17} fill={MUTED}>อ่าน / เขียน</T>
        </>
      )}

      {/* wrongReturn: the station hands back a string, so nothing reaches the folder */}
      {step === 'wrongReturn' ? (
        <>
          <SketchRect seedKey="gm/str" x={182} y={154} w={118} h={32} rounded stroke={danger} strokeWidth={2} />
          <T x={241} y={170} size={17} mono fill={danger}>"HELLO…"</T>
        </>
      ) : null}

      {/* wrongKey: the update names a slot the folder does not have */}
      {step === 'wrongKey' ? (
        <>
          <SketchRect seedKey="gm/key" x={182} y={154} w={118} h={32} rounded stroke={danger} strokeWidth={2} />
          <T x={241} y={170} size={17} mono fill={danger}>{'{ result }'}</T>
        </>
      ) : null}

      {/* the folder: state */}
      <SketchRect seedKey="gm/tab" x={FOLDER_X} y={176} w={92} h={18} rounded stroke={folderStroke} strokeWidth={1.6} />
      <SketchRect seedKey="gm/folder" x={FOLDER_X} y={190} w={FOLDER_W} h={124} rounded stroke={folderStroke} strokeWidth={folderWidth} fill={litSlip ? accent : undefined} />
      <T x={70} y={210} anchor="start" size={17} weight={700}>state</T>
      <SketchLine seedKey="gm/rule" x1={70} y1={226} x2={410} y2={226} stroke={MUTED} strokeWidth={1} />
      <T x={70} y={ROW_IN} anchor="start" size={17} mono weight={600}>input</T>
      <T x={180} y={ROW_IN} anchor="start" size={17} mono fill={filled ? INK : MUTED}>{input}</T>
      <T x={70} y={ROW_OUT} anchor="start" size={17} mono weight={600}>output</T>
      <T x={180} y={ROW_OUT} anchor="start" size={17} mono fill={step === 'wrongKey' ? danger : filled ? INK : MUTED}>{output}</T>
    </svg>
  );
}
