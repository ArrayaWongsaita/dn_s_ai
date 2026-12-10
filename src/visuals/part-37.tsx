// Part 37's drawings: a fork in the kitchen floor plan of Part 34–35.
// `Fork` is the graph: the order folder (state), the junction sign (router), two stations
// and the two END doors. `SourcePick` shows the two places the fork can sit.
// `PathMap` is the table that turns a path name into a station name, and the two ways
// a name can fail to find a station.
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

export type ForkStep = 'line' | 'fork' | 'trace5' | 'trace20' | 'router' | 'returnX';
export type ForkMark = 'junction' | 'router';

/** The graph band: START, the junction/router, the two stations, END, and the state folder below. */
export function Fork({ step, mark }: { step: ForkStep; mark?: ForkMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'line') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 370" role="img" aria-label="กราฟเส้นตรงจาก Part 34–35: START ผ่านสถานี increment และ addNote ไป END แฟ้ม state มี count กับ note" fontFamily="var(--rs-font)">
        <SketchRect seedKey="fk/line/start" x={12} y={56} w={44} h={52} rounded stroke={INK} strokeWidth={1.8} />
        <T x={34} y={38} size={17} weight={600}>START</T>
        <SketchArrow seedKey="fk/line/a1" x1={56} y1={82} x2={84} y2={82} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="fk/line/inc" x={86} y={50} w={136} h={64} rounded stroke={INK} strokeWidth={1.8} />
        <T x={154} y={70} size={18} weight={700}>increment</T>
        <T x={154} y={94} size={16} fill={MUTED}>สถานี</T>
        <SketchArrow seedKey="fk/line/a2" x1={222} y1={82} x2={244} y2={82} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="fk/line/note" x={246} y={50} w={112} h={64} rounded stroke={INK} strokeWidth={1.8} />
        <T x={302} y={70} size={18} weight={700}>addNote</T>
        <T x={302} y={94} size={16} fill={MUTED}>สถานี</T>
        <SketchArrow seedKey="fk/line/a3" x1={358} y1={82} x2={408} y2={82} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="fk/line/end" x={410} y={56} w={38} h={52} rounded stroke={INK} strokeWidth={1.8} />
        <T x={429} y={38} size={17} weight={600}>END</T>
        <T x={230} y={196} size={16} fill={MUTED}>ลูกศรตายตัวทุกครั้ง</T>

        <SketchRect seedKey="fk/line/tab" x={36} y={248} w={110} h={18} rounded stroke={INK} strokeWidth={1.5} />
        <SketchRect seedKey="fk/line/folder" x={36} y={266} w={388} h={92} rounded stroke={INK} strokeWidth={1.8} />
        <T x={50} y={284} anchor="start" size={17} weight={700}>แฟ้มออเดอร์</T>
        <SketchLine seedKey="fk/line/rule" x1={48} y1={298} x2={412} y2={298} stroke={MUTED} strokeWidth={1} />
        <T x={50} y={318} anchor="start" size={16} mono fill={MUTED}>count:</T>
        <T x={152} y={318} anchor="start" size={17} mono>1</T>
        <T x={50} y={344} anchor="start" size={16} mono fill={MUTED}>note:</T>
        <T x={152} y={344} anchor="start" size={16} mono>&apos;นับได้ 1 ครั้ง&apos;</T>
      </svg>
    );
  }

  const isRouter = step === 'router' || step === 'trace20' || step === 'returnX';
  const trace5 = step === 'trace5';
  const trace20 = step === 'trace20';
  const badReturn = step === 'returnX';
  const signLit = mark === 'router' && step === 'router';
  const junctionLit = mark === 'junction' && step === 'fork';
  const signStroke = badReturn ? danger : signLit || junctionLit ? accent : INK;
  const signFill = badReturn ? undefined : signLit || junctionLit ? accent : undefined;

  const roadBig = trace20 ? accent : trace5 || badReturn ? MUTED : INK;
  const roadSmall = trace5 ? accent : trace20 || badReturn ? MUTED : INK;
  const bigStroke = trace5 ? MUTED : trace20 ? accent : badReturn ? MUTED : INK;
  const smallStroke = trace20 ? MUTED : trace5 ? accent : badReturn ? MUTED : INK;
  const bigFill = trace20 ? accent : undefined;
  const smallFill = trace5 ? accent : undefined;

  const station = (x: number, y: number, name: string, stroke: string, fill: string | undefined, dead: boolean) => (
    <>
      <SketchRect seedKey={`fk/st/${name}/${y}`} x={x} y={y} w={120} h={64} rounded stroke={stroke} strokeWidth={trace5 || trace20 ? 2.4 : 1.8} fill={fill} dashed={dead} />
      <T x={x + 60} y={y + 22} size={18} weight={700} fill={dead ? MUTED : INK}>{name}</T>
      <T x={x + 60} y={y + 48} size={16} fill={MUTED}>{dead ? 'ไม่วิ่ง' : 'สถานี'}</T>
    </>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 460 370" role="img" aria-label="กราฟทางแยก: START ผ่านป้ายทางแยก router ที่อ่านแฟ้ม state แล้วไปสถานี big หรือ small แล้วจบที่ END" fontFamily="var(--rs-font)">
      <SketchRect seedKey="fk/start" x={12} y={56} w={44} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={34} y={38} size={17} weight={600}>START</T>
      <SketchArrow seedKey="fk/a0" x1={56} y1={82} x2={94} y2={82} stroke={badReturn ? danger : INK} strokeWidth={1.8} dashed={badReturn} />
      <SketchRect seedKey="fk/sign" x={96} y={44} w={130} h={84} rounded stroke={signStroke} strokeWidth={signLit || junctionLit || badReturn ? 2.6 : 1.8} fill={signFill} />
      {badReturn ? (
        <>
          <T x={161} y={68} size={17} weight={700} fill={danger}>router</T>
          <T x={161} y={96} size={16} mono fill={danger}>{'{ label }'}</T>
        </>
      ) : isRouter ? (
        <>
          <T x={161} y={68} size={17} weight={700}>router</T>
          <T x={161} y={96} size={16} fill={MUTED}>ป้ายทางแยก</T>
        </>
      ) : (
        <>
          <T x={161} y={68} size={17} weight={700}>ทางแยก</T>
          <T x={161} y={96} size={16} fill={MUTED}>จุดเลือกทาง</T>
        </>
      )}

      <SketchArrow seedKey="fk/road/big" x1={226} y1={68} x2={264} y2={48} stroke={roadBig} strokeWidth={trace20 ? 2.6 : 1.8} dashed={trace5 || badReturn} />
      <SketchArrow seedKey="fk/road/small" x1={226} y1={106} x2={264} y2={180} stroke={roadSmall} strokeWidth={trace5 ? 2.6 : 1.8} dashed={trace20 || badReturn} />
      {station(268, 16, 'big', bigStroke, bigFill, trace5)}
      {station(268, 148, 'small', smallStroke, smallFill, trace20)}

      <SketchArrow seedKey="fk/road/end-big" x1={388} y1={48} x2={408} y2={98} stroke={trace20 ? accent : trace5 || badReturn ? MUTED : INK} strokeWidth={trace20 ? 2.4 : 1.8} dashed={trace5 || badReturn} />
      <SketchArrow seedKey="fk/road/end-small" x1={388} y1={180} x2={408} y2={126} stroke={trace5 ? accent : trace20 || badReturn ? MUTED : INK} strokeWidth={trace5 ? 2.4 : 1.8} dashed={trace20 || badReturn} />
      <SketchRect seedKey="fk/end" x={410} y={86} w={38} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={429} y={70} size={17} weight={600}>END</T>

      {badReturn ? <T x={244} y={82} size={24} weight={700} fill={danger}>✗</T> : null}

      <SketchArrow seedKey="fk/read" x1={161} y1={130} x2={161} y2={262} stroke={signLit ? accent : MUTED} strokeWidth={signLit ? 2 : 1.5} dashed />
      <T x={172} y={200} anchor="start" size={16} fill={signLit ? accent : MUTED}>อ่าน state</T>

      <SketchRect seedKey="fk/tab" x={36} y={248} w={110} h={18} rounded stroke={INK} strokeWidth={1.5} />
      <SketchRect seedKey="fk/folder" x={36} y={266} w={388} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <T x={50} y={284} anchor="start" size={17} weight={700}>แฟ้มออเดอร์</T>
      <SketchLine seedKey="fk/rule" x1={48} y1={298} x2={412} y2={298} stroke={MUTED} strokeWidth={1} />
      <T x={50} y={318} anchor="start" size={16} mono fill={MUTED}>value:</T>
      <T x={152} y={318} anchor="start" size={17} mono weight={trace20 ? 600 : undefined} fill={trace20 ? accent : INK}>{trace20 ? '20' : '5'}</T>
      <T x={50} y={344} anchor="start" size={16} mono fill={MUTED}>label:</T>
      <T x={152} y={344} anchor="start" size={16} mono fill={trace5 || trace20 ? accent : MUTED}>
        {trace5 ? "\u0027ไม่เกิน 10\u0027" : trace20 ? "\u0027มากกว่า 10\u0027" : "''"}
      </T>

      {trace5 || trace20 ? (
        <T x={374} y={trace5 ? 164 : 32} size={20} weight={700} fill={accent}>✓</T>
      ) : null}
    </svg>
  );
}

/** The same fork, in both places it can sit: after START, or after a station. */
export function SourcePick() {
  const accent = roleColour('accent');
  const row = (y: number, feeder: string, note: string, lit: boolean, mono = false) => (
    <>
      <SketchRect seedKey={`sp/b/${y}`} x={12} y={y} w={100} h={48} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.8} fill={lit ? accent : undefined} />
      <T x={62} y={y + 24} size={17} weight={600} mono={mono}>{feeder}</T>
      <SketchArrow seedKey={`sp/a1/${y}`} x1={114} y1={y + 24} x2={136} y2={y + 24} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey={`sp/r/${y}`} x={140} y={y} w={100} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <T x={190} y={y + 24} size={17} weight={700}>router</T>
      <SketchArrow seedKey={`sp/a2/${y}`} x1={242} y1={y + 24} x2={268} y2={y + 24} stroke={MUTED} strokeWidth={1.8} dashed />
      <T x={278} y={y + 24} anchor="start" size={18} fill={MUTED}>…</T>
      <T x={12} y={y + 76} anchor="start" size={16} fill={MUTED}>{note}</T>
    </>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 400 240" role="img" aria-label="ป้ายทางแยกวางหลังประตู START หรือหลังสถานีหนึ่งก็ได้" fontFamily="var(--rs-font)">
      <T x={12} y={12} anchor="start" size={16} fill={MUTED}>source</T>
      {row(26, 'START', 'ถามตั้งแต่เปิดกราฟ (บทนี้)', true)}
      {row(128, '"a"', 'ถามหลังสถานี a รันจบ', false, true)}
    </svg>
  );
}

export type PathMapStep = 'table' | 'landing' | 'silent' | 'missingRow';
export type PathMapMark = 'table' | 'landing';

/** The table between the router's answer and the station it lands on. */
export function PathMap({ step, mark }: { step: PathMapStep; mark?: PathMapMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const table = step !== 'silent';
  const silent = step === 'silent';
  const missing = step === 'missingRow';
  const tableLit = mark === 'table' && step === 'table';
  const landing = step === 'landing';
  const answer = silent ? '"big"' : '"big" / "small"';

  return (
    <svg className="rs-figure" viewBox="0 0 460 380" role="img" aria-label="router คืนชื่อทาง ตาราง pathMap แปลงชื่อทางเป็นชื่อสถานี แล้วไปถึงสถานี big และ small" fontFamily="var(--rs-font)">
      <SketchRect seedKey="pm/router" x={150} y={12} w={160} h={54} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={28} size={17} weight={700}>router</T>
      <T x={230} y={54} size={16} mono fill={silent ? danger : MUTED}>{answer}</T>

      {table ? (
        <>
          <SketchArrow seedKey="pm/down" x1={230} y1={66} x2={230} y2={82} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="pm/table" x={30} y={86} w={400} h={130} rounded stroke={tableLit ? accent : INK} strokeWidth={tableLit ? 2.6 : 1.8} fill={tableLit ? accent : undefined} />
          <T x={44} y={106} anchor="start" size={17} weight={700}>pathMap</T>
          <SketchLine seedKey="pm/rule" x1={42} y1={118} x2={418} y2={118} stroke={MUTED} strokeWidth={1} />
          <T x={44} y={136} anchor="start" size={16} fill={MUTED}>ชื่อทาง</T>
          <T x={286} y={136} anchor="start" size={16} fill={MUTED}>ชื่อสถานี</T>
          <T x={52} y={162} anchor="start" size={17} mono>big</T>
          <T x={170} y={162} size={17} fill={MUTED}>→</T>
          <T x={292} y={162} anchor="start" size={17} mono>big</T>
          <T x={52} y={194} anchor="start" size={17} mono>small</T>
          <T x={170} y={194} size={17} fill={MUTED}>→</T>
          <T x={292} y={194} anchor="start" size={17} mono>small</T>
          <SketchArrow seedKey="pm/land/big" x1={94} y1={216} x2={94} y2={266} stroke={landing ? accent : INK} strokeWidth={landing ? 2.4 : 1.8} />
          <SketchArrow seedKey="pm/land/small" x1={230} y1={216} x2={230} y2={266} stroke={landing ? accent : INK} strokeWidth={landing ? 2.4 : 1.8} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="pm/bad/line" x1={196} y1={66} x2={104} y2={264} stroke={danger} strokeWidth={2} />
          <T x={156} y={156} anchor="start" size={16} mono fill={danger}>"big"</T>
          <T x={110} y={246} size={22} weight={700} fill={danger}>✗</T>
        </>
      )}

      <SketchRect seedKey="pm/st/big" x={34} y={270} w={120} h={62} rounded stroke={silent ? danger : INK} strokeWidth={silent ? 2.4 : 1.8} dashed={silent} />
      <T x={94} y={292} size={18} weight={700} fill={silent ? danger : INK}>{silent ? 'large' : 'big'}</T>
      <T x={94} y={318} size={16} fill={silent ? danger : MUTED}>{silent ? 'ชื่อไม่ตรง' : 'สถานี'}</T>

      <SketchRect seedKey="pm/st/small" x={170} y={270} w={120} h={62} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={292} size={18} weight={700}>small</T>
      <T x={230} y={318} size={16} fill={MUTED}>สถานี</T>

      {missing ? (
        <>
          <SketchRect seedKey="pm/st/large" x={306} y={270} w={120} h={62} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={366} y={292} size={18} weight={700} fill={danger}>large</T>
          <T x={366} y={318} size={16} fill={danger}>ไปไม่ถึง</T>
          <T x={366} y={250} size={22} weight={700} fill={danger}>✗</T>
        </>
      ) : null}

      {landing ? (
        <>
          <T x={142} y={282} size={20} weight={700} fill={ok}>✓</T>
          <T x={278} y={282} size={20} weight={700} fill={ok}>✓</T>
        </>
      ) : null}
    </svg>
  );
}
