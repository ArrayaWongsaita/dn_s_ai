// Part 54's drawings: two arrows from the same point (the angle, the shadow, the straight line), the circle of radius 1,
// the slots a dot product multiplies, the rulers that read in opposite directions, the ranked list cut at top-k,
// and the two rows of a dimension mismatch. Every number in a drawing is a number the real run printed.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight}>
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* The map: one sentence is one arrow from the same point               */
/* ------------------------------------------------------------------ */

// cosine(query, "ฉันชอบกินพิซซ่าและพาสต้า") = 0.8385, L2 = 0.5683 (runs/lesson-60.txt, runs/h-l2.txt).
const COS = 0.838494;
const SIN = Math.sqrt(1 - COS * COS);
const angleOf = (cos: number) => Math.acos(cos);
const OX = 120;
const OY = 190;
const R = 210;
const PX = OX + R * COS;
const PY = OY - R * SIN;

export type MapStep = 'intro' | 'vectors' | 'angle' | 'dot' | 'l2';

/** The question and one sentence, drawn as two arrows from the same point; each step measures them another way. */
export function MenuMap({ step, mark = 'none' }: { step: MapStep; mark?: 'none' | 'value' }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const warning = roleColour('warning');

  const caption: { text: string; colour: string } | null =
    mark !== 'value'
      ? null
      : step === 'angle'
        ? { text: 'cos θ = 0.838', colour: accent }
        : step === 'dot'
          ? { text: 'dot = 0.838', colour: secondary }
          : step === 'l2'
            ? { text: 'L2 = 0.568', colour: warning }
            : null;

  if (step === 'intro') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 170" role="img" aria-label="หนึ่งประโยคกลายเป็นตัวเลข 1,024 ตัว" fontFamily="var(--rs-font)">
        <T x={230} y={34} size={18}>
          ฉันชอบกินพิซซ่าและพาสต้า
        </T>
        {[0, 1, 2, 3, 4].map((i) => (
          <SketchRect key={i} seedKey={`mm/cell/${i}`} x={70 + i * 66} y={60} w={56} h={44} rounded stroke={MUTED} strokeWidth={1.4} />
        ))}
        <T x={412} y={82} size={20} fill={MUTED}>
          …
        </T>
        <T x={230} y={136} size={17} fill={MUTED}>
          1,024 ช่อง
        </T>
      </svg>
    );
  }

  return (
    <svg className="rs-figure" viewBox="0 0 460 240" role="img" aria-label="สอง vector จากจุดเดียวกัน วัดมุมหรือระยะทาง" fontFamily="var(--rs-font)">
      {caption ? (
        <T x={230} y={40} size={20} fill={caption.colour} weight={600}>
          {caption.text}
        </T>
      ) : null}

      {step === 'vectors' ? (
        <>
          <SketchRect seedKey="mm/question" x={150} y={18} w={160} h={46} rounded stroke={accent} strokeWidth={1.8} dashed />
          <T x={230} y={41} size={19} fill={accent} weight={600}>
            ใกล้ = ?
          </T>
        </>
      ) : null}

      {/* the point every arrow starts from */}
      <SketchEllipse seedKey="mm/origin" cx={OX} cy={OY} w={13} h={13} stroke={INK} strokeWidth={1.6} />
      <T x={OX - 12} y={OY + 2} size={16} fill={MUTED} anchor="end">
        0
      </T>

      {/* the query, along the horizontal */}
      <SketchArrow seedKey="mm/query" x1={OX} y1={OY} x2={OX + R} y2={OY} stroke={INK} strokeWidth={2} />
      <T x={OX + R + 10} y={OY + 2} size={17} anchor="start">
        คำถาม
      </T>

      {/* the sentence, at the angle its cosine says */}
      <SketchArrow seedKey="mm/pizza" x1={OX} y1={OY} x2={PX} y2={PY} stroke={INK} strokeWidth={2} />
      <T x={PX + 10} y={PY - 2} size={17} anchor="start">
        พิซซ่า
      </T>

      {/* the angle, between the two arrows */}
      <SketchPath seedKey="mm/arc" d={`M ${OX + 90} ${OY} A 90 90 0 0 0 ${OX + 90 * COS} ${OY - 90 * SIN}`} stroke={accent} strokeWidth={2} />
      <T x={OX + 108 * Math.cos(angleOf(COS) / 2)} y={OY - 108 * Math.sin(angleOf(COS) / 2)} size={16} fill={accent}>
        θ
      </T>

      {/* the shadow of b on a: the length dot measures */}
      {step === 'dot' ? (
        <>
          <SketchLine seedKey="mm/drop" x1={PX} y1={PY} x2={PX} y2={OY} stroke={secondary} strokeWidth={1.5} dashed />
          <SketchLine seedKey="mm/tickA" x1={OX} y1={OY + 12} x2={OX} y2={OY + 20} stroke={secondary} strokeWidth={1.6} />
          <SketchLine seedKey="mm/tickB" x1={PX} y1={OY + 12} x2={PX} y2={OY + 20} stroke={secondary} strokeWidth={1.6} />
          <SketchLine seedKey="mm/bracket" x1={OX} y1={OY + 16} x2={PX} y2={OY + 16} stroke={secondary} strokeWidth={1.6} />
          <T x={(OX + PX) / 2} y={OY + 32} size={16} fill={secondary}>
            เงา
          </T>
        </>
      ) : null}

      {/* the straight line between the tips: the distance L2 */}
      {step === 'l2' ? (
        <>
          <SketchLine seedKey="mm/l2" x1={OX + R} y1={OY} x2={PX} y2={PY} stroke={warning} strokeWidth={2} dashed />
          <T x={OX + R + 6} y={OY - 24} size={16} fill={warning} anchor="start">
            L2
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The circle of radius 1                                              */
/* ------------------------------------------------------------------ */

const CX = 225;
const CY = 175;
const CR = 110;
const CPX = CX + CR * COS;
const CPY = CY - CR * SIN;

/** Both arrows end on the same circle: their length is 1. `normalize` adds the arrow that is four times too long. */
export function UnitCircle({ mode = 'unit', mark = false }: { mode?: 'unit' | 'normalize'; mark?: boolean }) {
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="ลูกศรสองเส้นจบที่วงกลมรัศมี 1" fontFamily="var(--rs-font)">
      {mark ? (
        <T x={230} y={40} size={20} fill={accent} weight={600}>
          |a| = |b| = 1
        </T>
      ) : null}

      <SketchEllipse seedKey="uc/circle" cx={CX} cy={CY} w={CR * 2} h={CR * 2} stroke={MUTED} strokeWidth={1.4} dashed />
      <SketchLine seedKey="uc/radius" x1={CX} y1={CY} x2={CX} y2={CY - CR} stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={CX + 10} y={CY - CR / 2} size={16} fill={MUTED} anchor="start">
        1
      </T>

      <SketchEllipse seedKey="uc/origin" cx={CX} cy={CY} w={13} h={13} stroke={INK} strokeWidth={1.6} />
      <T x={CX - 12} y={CY + 2} size={16} fill={MUTED} anchor="end">
        0
      </T>

      {mode === 'normalize' ? (
        <>
          <SketchArrow seedKey="uc/long" x1={CX} y1={CY} x2={CX + 1.8 * CR * COS} y2={CY - 1.8 * CR * SIN} stroke={MUTED} strokeWidth={2} />
          <T x={CX + 1.8 * CR * COS + 8} y={CY - 1.8 * CR * SIN + 2} size={16} fill={MUTED} anchor="start">
            ยาว 4
          </T>
          <SketchArrow seedKey="uc/pizza" x1={CX} y1={CY} x2={CPX} y2={CPY} stroke={accent} strokeWidth={2.2} />
          <T x={CPX + 6} y={CPY + 20} size={17} fill={accent} anchor="start">
            ยาว 1
          </T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="uc/pizza" x1={CX} y1={CY} x2={CPX} y2={CPY} stroke={INK} strokeWidth={2} />
          <T x={CPX + 10} y={CPY - 2} size={17} anchor="start">
            พิซซ่า
          </T>
        </>
      )}

      <SketchArrow seedKey="uc/query" x1={CX} y1={CY} x2={CX + CR} y2={CY} stroke={INK} strokeWidth={2} />
      <T x={CX + CR + 10} y={CY + 2} size={17} anchor="start">
        คำถาม
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The slots of a dot product                                          */
/* ------------------------------------------------------------------ */

/** One slot of the product: a[i] × b[i], added up over all 1,024 slots. */
export function Slots() {
  const secondary = roleColour('secondary');
  const cell = (x: number, y: number, label: string, key: string, lit: boolean) => (
    <g key={key}>
      <SketchRect seedKey={`sl/${key}`} x={x} y={y} w={54} h={38} rounded stroke={lit ? secondary : MUTED} strokeWidth={lit ? 2 : 1.4} />
      <T x={x + 27} y={y + 19} size={16} fill={lit ? secondary : INK}>
        {label}
      </T>
    </g>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 400 250" role="img" aria-label="สองแถวตัวเลขคูณกันช่องต่อช่องแล้วบวกเป็น dot" fontFamily="var(--rs-font)">
      {['a[0]', 'a[1]', 'a[2]'].map((label, index) => cell(96 + index * 68, 38, label, `a${index}`, index === 0))}
      <T x={312} y={57} size={18} fill={MUTED}>
        …
      </T>
      <T x={72} y={91} size={22} fill={secondary} weight={600}>
        ×
      </T>
      {['b[0]', 'b[1]', 'b[2]'].map((label, index) => cell(96 + index * 68, 92, label, `b${index}`, index === 0))}
      <T x={312} y={111} size={18} fill={MUTED}>
        …
      </T>
      <SketchLine seedKey="sl/down" x1={123} y1={138} x2={123} y2={170} stroke={secondary} strokeWidth={1.6} />
      <T x={140} y={154} size={16} fill={secondary} anchor="start">
        คูณแล้วบวก
      </T>
      <SketchRect seedKey="sl/out" x={96} y={182} w={230} h={46} rounded stroke={secondary} strokeWidth={2} fill={secondary} />
      <T x={211} y={205} size={17} weight={600}>
        dot = 0.838
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The rulers                                                          */
/* ------------------------------------------------------------------ */

const ZX0 = 60;
const ZX1 = 400;
/** A cosine score in the zoomed band 0.70 – 0.86. */
const zoomX = (value: number) => ZX0 + ((value - 0.7) / 0.16) * (ZX1 - ZX0);

const COSINE_ROWS = [
  { name: 'แมว', value: 0.731, label: 'แมว 0.731', row: 'up' },
  { name: 'ฝนตก', value: 0.767, label: 'ฝนตก 0.767', row: 'down' },
  { name: 'อิตาเลียน', value: 0.805, label: 'อิตาเลียน 0.805', row: 'up' },
  { name: 'พิซซ่า', value: 0.838, label: 'พิซซ่า 0.838', row: 'down' },
] as const;

export type RulerMode = 'directions' | 'spread' | 'threshold' | 'l2sorted';

/** Which way each ruler reads, where the four cosine scores sit, and the same four distances read backwards. */
export function Rulers({ mode }: { mode: RulerMode }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const muted = MUTED;

  if (mode === 'directions') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 260" role="img" aria-label="cosine มากคือใกล้ กับ L2 น้อยคือใกล้" fontFamily="var(--rs-font)">
        <T x={96} y={44} size={18} anchor="start" weight={600}>
          cosine / dot
        </T>
        <SketchLine seedKey="rl/cos" x1={96} y1={76} x2={404} y2={76} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="rl/cosArrow" x1={344} y1={76} x2={406} y2={76} stroke={accent} strokeWidth={2} />
        <T x={96} y={102} size={17} fill={muted} anchor="start">
          ไกล
        </T>
        <T x={406} y={102} size={17} fill={accent} anchor="end" weight={600}>
          ใกล้
        </T>

        <T x={96} y={168} size={18} anchor="start" weight={600}>
          L2
        </T>
        <SketchLine seedKey="rl/l2" x1={96} y1={200} x2={404} y2={200} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="rl/l2Arrow" x1={156} y1={200} x2={94} y2={200} stroke={warning} strokeWidth={2} />
        <T x={96} y={226} size={17} fill={warning} anchor="start" weight={600}>
          ใกล้
        </T>
        <T x={406} y={226} size={17} fill={muted} anchor="end">
          ไกล
        </T>
      </svg>
    );
  }

  if (mode === 'spread') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="คะแนนทั้งสี่อยู่ชิดปลายข้าง 1 และภาพขยายของแถบ 0.70 ถึง 0.86" fontFamily="var(--rs-font)">
        <SketchLine seedKey="sp/axis" x1={ZX0} y1={64} x2={ZX1} y2={64} stroke={INK} strokeWidth={1.8} />
        <T x={ZX0} y={88} size={16} fill={muted}>
          −1
        </T>
        <T x={230} y={88} size={16} fill={muted}>
          0
        </T>
        <T x={ZX1} y={88} size={16} fill={muted}>
          1
        </T>
        <SketchRect
          seedKey="sp/band"
          x={ZX0 + ((0.731 + 1) / 2) * (ZX1 - ZX0)}
          y={54}
          w={((0.838 - 0.731) / 2) * (ZX1 - ZX0)}
          h={20}
          rounded
          stroke={accent}
          strokeWidth={1.8}
          fill={accent}
        />
        <T x={ZX0 + ((0.731 + 0.838) / 2 + 1) * (ZX1 - ZX0) / 2} y={34} size={17} fill={accent} weight={600}>
          ทั้งสี่คู่อยู่ตรงนี้
        </T>

        <SketchRect seedKey="sp/zoom" x={30} y={112} w={400} h={164} rounded stroke={muted} strokeWidth={1.4} dashed />
        <T x={42} y={130} size={16} fill={muted} anchor="start">
          ขยายแถบ 0.70 – 0.86
        </T>
        <SketchLine seedKey="sp/zaxis" x1={ZX0} y1={200} x2={ZX1} y2={200} stroke={INK} strokeWidth={1.8} />
        {COSINE_ROWS.map((score, index) => (
          <g key={score.name}>
            <SketchEllipse seedKey={`sp/dot/${index}`} cx={zoomX(score.value)} cy={200} w={14} h={14} stroke={accent} strokeWidth={2} fill={accent} />
            <SketchLine
              seedKey={`sp/tick/${index}`}
              x1={zoomX(score.value)}
              y1={score.row === 'up' ? 193 : 207}
              x2={zoomX(score.value)}
              y2={score.row === 'up' ? 178 : 236}
              stroke={muted}
              strokeWidth={1.2}
            />
            <T x={zoomX(score.value)} y={score.row === 'up' ? 168 : 248} size={16}>
              {score.label}
            </T>
          </g>
        ))}
      </svg>
    );
  }

  if (mode === 'threshold') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 290" role="img" aria-label="แถบ 0.70 ถึง 0.86 กับเส้นเกณฑ์ 0.75 ตัดกลาง" fontFamily="var(--rs-font)">
        <SketchLine seedKey="th/axis" x1={ZX0} y1={176} x2={ZX1} y2={176} stroke={INK} strokeWidth={1.8} />
        <SketchLine seedKey="th/limit" x1={zoomX(0.75)} y1={56} x2={zoomX(0.75)} y2={212} stroke={danger} strokeWidth={2} dashed />
        <T x={zoomX(0.75)} y={44} size={17} fill={danger} weight={600}>
          0.75
        </T>
        {COSINE_ROWS.map((score, index) => {
          const passes = score.value >= 0.75;
          return (
            <g key={score.name}>
              <SketchEllipse seedKey={`th/dot/${index}`} cx={zoomX(score.value)} cy={176} w={16} h={16} stroke={passes ? danger : muted} strokeWidth={2} fill={passes ? danger : muted} />
              <SketchLine
                seedKey={`th/tick/${index}`}
                x1={zoomX(score.value)}
                y1={score.row === 'up' ? 168 : 184}
                x2={zoomX(score.value)}
                y2={score.row === 'up' ? 148 : 204}
                stroke={muted}
                strokeWidth={1.2}
              />
              <T x={zoomX(score.value)} y={score.row === 'up' ? 138 : 214} size={16} fill={passes ? danger : muted} weight={passes ? 600 : undefined}>
                {score.label}
              </T>
            </g>
          );
        })}
        <T x={310} y={258} size={16} fill={danger} weight={600}>
          ผ่านเกณฑ์
        </T>
        <T x={96} y={258} size={16} fill={muted}>
          ไม่ผ่าน
        </T>
      </svg>
    );
  }

  // The L2 ruler with the four real distances: the code sorts it from far to near and takes the first.
  const L2_ROWS = [
    { name: 'พิซซ่า', value: 0.568, label: 'พิซซ่า 0.568', row: 'up' },
    { name: 'อิตาเลียน', value: 0.625, label: 'อิตาเลียน 0.625', row: 'down' },
    { name: 'ฝนตก', value: 0.683, label: 'ฝนตก 0.683', row: 'up' },
    { name: 'แมว', value: 0.733, label: 'แมว 0.733', row: 'down' },
  ] as const;
  const l2X = (value: number) => ZX0 + ((value - 0.55) / 0.2) * (ZX1 - ZX0);
  return (
    <svg className="rs-figure" viewBox="0 0 460 240" role="img" aria-label="ไม้บรรทัด L2 สี่ระยะ แมวอยู่ไกลสุดและถูกหยิบเป็นตัวแรก" fontFamily="var(--rs-font)">
      <T x={ZX0} y={36} size={17} anchor="start" weight={600}>
        L2 (ยิ่งมาก ยิ่งไกล)
      </T>
      <SketchLine seedKey="l2/axis" x1={ZX0} y1={180} x2={ZX1} y2={180} stroke={INK} strokeWidth={1.8} />
      {L2_ROWS.map((row, index) => {
        const far = row.name === 'แมว';
        const colour = far ? danger : muted;
        return (
          <g key={row.name}>
            <SketchEllipse seedKey={`l2/dot/${index}`} cx={l2X(row.value)} cy={180} w={14} h={14} stroke={colour} strokeWidth={2} fill={colour} />
            {far ? null : (
              <SketchLine
                seedKey={`l2/tick/${index}`}
                x1={l2X(row.value)}
                y1={row.row === 'up' ? 172 : 188}
                x2={l2X(row.value)}
                y2={row.row === 'up' ? 154 : 208}
                stroke={muted}
                strokeWidth={1.2}
              />
            )}
            <T x={l2X(row.value)} y={row.row === 'up' ? 144 : 218} size={16} fill={colour} weight={far ? 600 : undefined}>
              {row.label}
            </T>
          </g>
        );
      })}
      <SketchRect seedKey="l2/first" x={l2X(0.733) - 44} y={102} w={88} h={30} rounded stroke={danger} strokeWidth={2} />
      <T x={l2X(0.733)} y={117} size={16} fill={danger} weight={600}>
        ตัวแรก
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* top-k                                                               */
/* ------------------------------------------------------------------ */

/** The four scores sorted from near to far, cut after the second: top-2. */
export function RankList() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const rows = [
    { name: 'พิซซ่าและพาสต้า', score: '0.838' },
    { name: 'อิตาเลียน', score: '0.805' },
    { name: 'ฝนตก', score: '0.767' },
    { name: 'แมว', score: '0.731' },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 460 270" role="img" aria-label="สี่คะแนนเรียงจากมากไปน้อย ตัดหลังแถวที่สอง" fontFamily="var(--rs-font)">
      {rows.map((row, index) => {
        const y = 26 + index * 56;
        const kept = index < 2;
        return (
          <g key={row.name}>
            <SketchRect seedKey={`rk/${index}`} x={22} y={y} w={366} h={42} rounded stroke={kept ? success : MUTED} strokeWidth={kept ? 2.2 : 1.4} />
            <T x={38} y={y + 21} size={16} fill={kept ? INK : MUTED} anchor="start">
              {row.name}
            </T>
            <T x={354} y={y + 21} size={16} fill={kept ? success : MUTED} anchor="end" weight={600}>
              {row.score}
            </T>
          </g>
        );
      })}
      <SketchLine seedKey="rk/cut" x1={16} y1={128} x2={392} y2={128} stroke={danger} strokeWidth={2} dashed />
      <T x={398} y={128} size={16} fill={danger} anchor="start" weight={600}>
        top-2
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Two dot scores side by side                                         */
/* ------------------------------------------------------------------ */

/** The two dot scores of the ×4 run: the longer vector wins even though cosine still prefers the pizza. */
export function DotBars() {
  const secondary = roleColour('secondary');
  const danger = roleColour('danger');
  const rows = [
    { label: 'พิซซ่า', value: 0.838, long: false },
    { label: 'แมว ×4', value: 2.926, long: true },
  ];
  const track = 200;
  return (
    <svg className="rs-figure" viewBox="0 0 400 180" role="img" aria-label="แท่ง dot ของพิซซ่า 0.838 กับแมว 2.926" fontFamily="var(--rs-font)">
      {rows.map((row, index) => {
        const y = 40 + index * 62;
        const length = (row.value / 2.926) * track;
        return (
          <g key={row.label}>
            <T x={14} y={y + 16} size={17} anchor="start">
              {row.label}
            </T>
            <SketchRect
              seedKey={`db/bar/${index}`}
              x={130}
              y={y}
              w={length}
              h={32}
              rounded
              stroke={row.long ? danger : secondary}
              strokeWidth={2}
              fill={row.long ? danger : secondary}
              fillStyle="hachure"
            />
            <T x={130 + length + 10} y={y + 16} size={17} anchor="start" fill={row.long ? danger : INK} weight={row.long ? 600 : undefined}>
              {row.value.toFixed(3)}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* A dimension mismatch                                                */
/* ------------------------------------------------------------------ */

/** 1,024 slots in the query, 768 in the stored vector: the loop reads past the end and gets NaN, with no error. */
export function DimRows() {
  const danger = roleColour('danger');
  const cell = (x: number, y: number, key: string, colour: string) => (
    <SketchRect key={key} seedKey={`dr/${key}`} x={x} y={y} w={46} h={32} rounded stroke={colour} strokeWidth={1.4} />
  );
  return (
    <svg className="rs-figure" viewBox="0 0 460 230" role="img" aria-label="แถว 1,024 ช่องกับแถว 768 ช่อง ช่องที่ห้าของแถวล่างไม่มี" fontFamily="var(--rs-font)">
      <T x={14} y={42} size={16} anchor="start">
        คำถาม
      </T>
      <T x={14} y={104} size={16} anchor="start">
        ที่เก็บไว้
      </T>
      {[0, 1, 2, 3, 4].map((i) => cell(116 + i * 52, 26, `a${i}`, INK))}
      <T x={392} y={42} size={16} anchor="start">
        1,024
      </T>
      {[0, 1, 2, 3].map((i) => cell(116 + i * 52, 88, `b${i}`, INK))}
      <T x={392} y={104} size={16} anchor="start">
        768
      </T>
      <SketchRect seedKey="dr/last" x={116 + 4 * 52} y={88} w={46} h={32} rounded stroke={danger} strokeWidth={2} dashed />
      <SketchLine seedKey="dr/drop" x1={116 + 4 * 52 + 23} y1={58} x2={116 + 4 * 52 + 23} y2={88} stroke={danger} strokeWidth={1.6} dashed />
      <T x={116 + 4 * 52 + 23} y={146} size={16} fill={danger} weight={600}>
        ช่องนี้ไม่มี
      </T>
      <T x={230} y={196} size={17} fill={danger} weight={600}>
        undefined × ตัวเลข = NaN
      </T>
    </svg>
  );
}
