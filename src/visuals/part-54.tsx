// Part 54's drawings: the menu map (a sentence is an arrow from the same point), the two rulers that read in opposite
// directions, the slot-by-slot product, and the ranked list cut at top-k. Every number in a drawing is the run's number.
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

// The lesson's own pair: cosine(query, พิซซ่า) = 0.838, L2 = 0.568 (runs/lesson-60.txt, runs/h-l2.txt).
const COS = 0.838494;
const L2 = 0.5683;
const COS_FAR = 0.7315; // the cat pair, used by the two watchout pictures
const R = 126;
const OX = 160;
const OY = 208;
const angleOf = (cos: number) => Math.acos(cos);
const at = (cos: number, radius = R): [number, number] => [
  OX + radius * Math.cos(angleOf(cos)),
  OY - radius * Math.sin(angleOf(cos)),
];

export type MenuStep = 'intro' | 'vectors' | 'lengths' | 'angle' | 'dot' | 'l2' | 'unit' | 'normalize';
/** `value` adds the number (or the lengths) the know slide names; the other marks draw a mistake. */
export type MenuMark = 'none' | 'value' | 'long' | 'flipped' | 'nan';

/** The menu map: one sentence is one arrow pinned to the same point. Its step adds one measurement. */
export function MenuMap({ step, mark = 'none' }: { step: MenuStep; mark?: MenuMark }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const [px, py] = at(COS);
  const [qx, qy] = at(1);
  const [cx, cy] = at(COS_FAR);
  const showPair = step !== 'intro';

  const caption: { text: string; colour: string } | null =
    mark === 'nan'
      ? { text: 'cosine = NaN', colour: danger }
      : mark === 'long'
        ? { text: 'dot 2.926 ชนะ 0.838', colour: danger }
        : mark === 'flipped'
          ? { text: 'L2 0.733 ถูกเลือกเป็นที่ 1', colour: danger }
          : mark === 'value'
            ? step === 'angle'
              ? { text: 'cos θ = 0.838', colour: accent }
              : step === 'dot'
                ? { text: '|b| · cos θ = 0.838', colour: secondary }
                : step === 'l2'
                  ? { text: 'L2 = 0.568', colour: warning }
                  : step === 'unit'
                    ? { text: '|a| = |b| = 1', colour: accent }
                    : null
            : null;

  if (mark === 'nan') {
    // 1,024 dims against 768: cosine loops over the longer one and reads undefined slots.
    // Kept short on purpose: on a phone this drawing sits under a seven-line output.
    const row = (y: number, count: number, label: string, colour: string, tag: string) => (
      <>
        {Array.from({ length: count }, (_, i) => (
          <SketchRect key={`${tag}/${i}`} seedKey={`nan/${tag}/${i}`} x={40 + i * 62} y={y} w={52} h={32} rounded stroke={colour} strokeWidth={1.6} />
        ))}
        <T x={40 + count * 62 + 6} y={y + 16} size={16} fill={colour} anchor="start">
          {label}
        </T>
      </>
    );
    return (
      <svg className="rs-figure" viewBox="0 0 460 200" role="img" aria-label="แถว 1,024 ช่องกับแถว 768 ช่อง ไม่เท่ากัน" fontFamily="var(--rs-font)">
        <T x={40} y={18} size={17} anchor="start">
          query ตอนค้นหา
        </T>
        {row(28, 5, '1,024 ช่อง', INK, 'a')}
        <T x={40} y={88} size={17} anchor="start">
          เวกเตอร์ที่เก็บไว้
        </T>
        {row(98, 4, '768 ช่อง', danger, 'b')}
        <T x={230} y={164} size={19} fill={danger} weight={600}>
          cosine = NaN
        </T>
      </svg>
    );
  }

  return (
    <svg className="rs-figure" viewBox="0 0 460 340" role="img" aria-label="ลูกศรสองเส้นจากจุดเดียวกัน วัดมุมหรือระยะทาง" fontFamily="var(--rs-font)">
      {caption ? (
        <T x={230} y={40} size={19} fill={caption.colour} weight={600}>
          {caption.text}
        </T>
      ) : null}

      {step === 'vectors' ? (
        <>
          <SketchRect seedKey="mm/unknown" x={186} y={36} w={128} h={50} rounded stroke={accent} strokeWidth={1.8} dashed />
          <T x={250} y={61} size={24} fill={accent} weight={600}>
            ?
          </T>
        </>
      ) : null}

      {step === 'intro' ? (
        <>
          <T x={230} y={44} size={17}>
            ฉันชอบกินพิซซ่าและพาสต้า
          </T>
          {[0, 1, 2, 3, 4].map((i) => (
            <SketchRect key={i} seedKey={`mm/cell/${i}`} x={44 + i * 70} y={68} w={58} h={38} rounded stroke={MUTED} strokeWidth={1.4} />
          ))}
          <T x={396} y={87} size={18} fill={MUTED} anchor="start">
            …
          </T>
          <T x={230} y={136} size={16} fill={MUTED}>
            1,024 ช่อง
          </T>
        </>
      ) : null}

      {/* the point every arrow is pinned to */}
      <SketchEllipse seedKey="mm/origin" cx={OX} cy={OY} w={14} h={14} stroke={INK} strokeWidth={1.6} />
      <T x={OX - 4} y={OY + 22} size={16} fill={MUTED}>
        0
      </T>

      {step === 'unit' || step === 'normalize' ? <SketchEllipse seedKey="mm/unit" cx={OX} cy={OY} w={R * 2} h={R * 2} stroke={MUTED} strokeWidth={1.4} dashed /> : null}
      {step === 'unit' || step === 'normalize' ? (
        <T x={OX} y={OY - R - 16} size={16} fill={MUTED}>
          รัศมี 1
        </T>
      ) : null}

      {/* the query arrow, along the horizontal */}
      <SketchArrow seedKey="mm/query" x1={OX} y1={OY} x2={qx} y2={qy} stroke={INK} strokeWidth={2} />
      <T x={qx + 10} y={qy + 2} size={17} anchor="start">
        {step === 'intro' ? 'ประโยค' : 'คำถาม'}
      </T>

      {step === 'normalize' ? (
        <>
          <SketchArrow seedKey="mm/long" x1={OX} y1={OY} x2={OX + 2 * R * Math.cos(angleOf(COS))} y2={OY - 2 * R * Math.sin(angleOf(COS))} stroke={MUTED} strokeWidth={2} />
          <T x={OX + 2 * R * Math.cos(angleOf(COS)) - 8} y={OY - 2 * R * Math.sin(angleOf(COS)) - 16} size={16} fill={MUTED} anchor="end">
            ยาว |b|
          </T>
        </>
      ) : null}

      {showPair ? (
        <>
          <SketchArrow seedKey="mm/pizza" x1={OX} y1={OY} x2={px} y2={py} stroke={step === 'normalize' ? accent : INK} strokeWidth={2} />
          <T x={px + 10} y={py + 6} size={17} fill={step === 'normalize' ? accent : INK} anchor="start">
            {step === 'normalize' ? 'ยาว 1' : 'พิซซ่า'}
          </T>
        </>
      ) : null}

      {(mark === 'flipped' || mark === 'long') && (
        <>
          <SketchArrow
            seedKey="mm/cat"
            x1={OX}
            y1={OY}
            x2={mark === 'long' ? OX + 1.7 * R * Math.cos(angleOf(COS_FAR)) : cx}
            y2={mark === 'long' ? OY - 1.7 * R * Math.sin(angleOf(COS_FAR)) : cy}
            stroke={danger}
            strokeWidth={2.2}
          />
          <T
            x={mark === 'long' ? OX + 1.7 * R * Math.cos(angleOf(COS_FAR)) + 8 : cx - 8}
            y={mark === 'long' ? OY - 1.7 * R * Math.sin(angleOf(COS_FAR)) + 4 : cy - 16}
            size={16}
            fill={danger}
            anchor={mark === 'long' ? 'start' : 'end'}
          >
            {mark === 'long' ? 'แมว ×4' : 'แมว'}
          </T>
        </>
      )}

      {/* the angle between the two arrows */}
      {(step === 'angle' || step === 'unit') ? (
        <>
          <SketchPath seedKey="mm/arc" d={`M ${OX + 64} ${OY} A 64 64 0 0 0 ${OX + 64 * Math.cos(angleOf(COS))} ${OY - 64 * Math.sin(angleOf(COS))}`} stroke={accent} strokeWidth={2} />
          <T x={OX + 78} y={OY - 26} size={16} fill={accent}>
            θ
          </T>
        </>
      ) : null}

      {/* the lengths of the two arrows */}
      {step === 'lengths' && (
        <>
          <T x={OX + 62} y={OY + 22} size={16} fill={MUTED} anchor="start">
            |a| = 1
          </T>
          <T x={px - 26} y={py - 16} size={16} fill={MUTED} anchor="end">
            |b| = 1
          </T>
        </>
      )}

      {/* the shadow of b on a: that is what dot multiplies */}
      {step === 'dot' ? (
        <>
          <SketchLine seedKey="mm/proj" x1={px} y1={py} x2={px} y2={OY} stroke={secondary} strokeWidth={1.6} dashed />
          <SketchLine seedKey="mm/axis" x1={px} y1={OY + 8} x2={px} y2={OY + 16} stroke={secondary} strokeWidth={2} />
        </>
      ) : null}

      {/* the straight line between the tips: that is L2 */}
      {step === 'l2' || mark === 'flipped' ? (
        <SketchLine
          seedKey="mm/l2"
          x1={qx}
          y1={qy}
          x2={mark === 'flipped' ? cx : px}
          y2={mark === 'flipped' ? cy : py}
          stroke={warning}
          strokeWidth={2}
          dashed
        />
      ) : null}
      {step === 'l2' && mark === 'value' ? (
        <T x={qx + 8} y={py + 44} size={16} fill={warning} anchor="start">
          0.568
        </T>
      ) : null}

      {/* the two watchout pictures */}
      {mark === 'flipped' ? (
        <>
          <SketchRect seedKey="mm/rank" x={cx + 12} y={cy - 34} w={78} h={30} rounded stroke={danger} strokeWidth={2} fill={danger} />
          <T x={cx + 51} y={cy - 19} size={16} weight={600}>
            ที่ 1
          </T>
          <T x={px + 10} y={py + 30} size={16} fill={success} anchor="start" weight={600}>
            ใกล้สุด
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** The two rulers read in opposite directions; the second mode puts the four scores against a 0.75 line; the third
 *  shows how narrow the scores' band is, with a magnified inset of it. */
export function Rulers({ mode }: { mode: 'directions' | 'threshold' | 'spread' }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const muted = MUTED;
  const x0 = 96;
  const x1 = 408;
  const at = (value: number) => x0 + value * (x1 - x0);

  if (mode === 'spread') {
    // The four cosine scores of lesson 60, on a −1..1 axis and then zoomed to 0.70–0.86.
    const scores = [
      { label: 'แมว 0.731', value: 0.731, row: 'up' },
      { label: 'ฝน 0.767', value: 0.767, row: 'down' },
      { label: 'อิตาเลียน 0.805', value: 0.805, row: 'up' },
      { label: 'พิซซ่า 0.838', value: 0.838, row: 'down' },
    ];
    const zx0 = 70;
    const zx1 = 396;
    const zoom = (value: number) => zx0 + ((value - 0.7) / 0.16) * (zx1 - zx0);
    return (
      <svg className="rs-figure" viewBox="0 0 460 320" role="img" aria-label="คะแนนทั้งสี่อยู่กลางแถบ −1 ถึง 1 และภาพขยายของแถบ 0.70 ถึง 0.86" fontFamily="var(--rs-font)">
        <SketchLine seedKey="sp/axis" x1={60} y1={64} x2={400} y2={64} stroke={INK} strokeWidth={1.8} />
        <T x={60} y={88} size={16} fill={muted}>
          −1
        </T>
        <T x={230} y={88} size={16} fill={muted}>
          0
        </T>
        <T x={400} y={88} size={16} fill={muted}>
          1
        </T>
        <SketchRect seedKey="sp/band" x={370} y={52} w={12} h={24} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
        <T x={362} y={36} size={16} fill={accent} anchor="end">
          ทั้งสี่คู่
        </T>

        <SketchRect seedKey="sp/zoom" x={30} y={116} w={400} h={180} rounded stroke={muted} strokeWidth={1.4} dashed />
        <T x={42} y={134} size={16} fill={muted} anchor="start">
          ขยายแถบ 0.70 – 0.86
        </T>
        <SketchLine seedKey="sp/zaxis" x1={zx0} y1={196} x2={zx1} y2={196} stroke={INK} strokeWidth={1.8} />
        {scores.map((score, index) => (
          <g key={score.label}>
            <SketchEllipse seedKey={`sp/dot/${index}`} cx={zoom(score.value)} cy={196} w={14} h={14} stroke={accent} strokeWidth={2} fill={accent} />
            <SketchLine seedKey={`sp/tick/${index}`} x1={zoom(score.value)} y1={203} x2={zoom(score.value)} y2={score.row === 'up' ? 172 : 224} stroke={muted} strokeWidth={1.2} />
            <T x={zoom(score.value)} y={score.row === 'up' ? 164 : 238} size={16} fill={INK}>
              {score.label}
            </T>
          </g>
        ))}
      </svg>
    );
  }

  if (mode === 'threshold') {
    // The same band as `spread`, now with the 0.75 line cutting through it: pizza 0.838, italian 0.805 and rain 0.767
    // stay, cat 0.731 falls out (runs/lesson-60.txt).
    const zx0 = 60;
    const zx1 = 400;
    const zoom = (value: number) => zx0 + ((value - 0.7) / 0.16) * (zx1 - zx0);
    const scores = [
      { label: 'แมว 0.731', value: 0.731, row: 'up', passes: false },
      { label: 'ฝนตก 0.767', value: 0.767, row: 'down', passes: true },
      { label: 'อิตาเลียน 0.805', value: 0.805, row: 'up', passes: true },
      { label: 'พิซซ่า 0.838', value: 0.838, row: 'down', passes: true },
    ];
    return (
      <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="แถบ 0.70 ถึง 0.86 กับเส้น threshold 0.75 ตัดกลาง" fontFamily="var(--rs-font)">
        <SketchLine seedKey="th/axis" x1={zx0} y1={170} x2={zx1} y2={170} stroke={INK} strokeWidth={1.8} />
        <T x={zx0} y={196} size={16} fill={muted} anchor="start">
          0.70
        </T>
        <T x={zx1} y={196} size={16} fill={muted} anchor="end">
          0.86
        </T>
        <SketchLine seedKey="th/limit" x1={zoom(0.75)} y1={56} x2={zoom(0.75)} y2={206} stroke={danger} strokeWidth={2} dashed />
        <T x={zoom(0.75)} y={38} size={17} fill={danger} weight={600}>
          0.75
        </T>
        {scores.map((score, index) => (
          <g key={score.label}>
            <SketchEllipse
              seedKey={`th/dot/${index}`}
              cx={zoom(score.value)}
              cy={170}
              w={16}
              h={16}
              stroke={score.passes ? danger : muted}
              strokeWidth={2}
              fill={score.passes ? danger : muted}
            />
            <SketchLine seedKey={`th/tick/${index}`} x1={zoom(score.value)} y1={178} x2={zoom(score.value)} y2={score.row === 'up' ? 132 : 212} stroke={muted} strokeWidth={1.2} />
            <T
              x={index === 0 ? zoom(score.value) - 4 : zoom(score.value)}
              y={score.row === 'up' ? 122 : 230}
              size={16}
              fill={score.passes ? danger : muted}
              weight={score.passes ? 600 : undefined}
              anchor={index === 0 ? 'end' : 'middle'}
            >
              {score.label}
            </T>
          </g>
        ))}
        <T x={zoom(0.78)} y={268} size={16} fill={danger} anchor="middle">
          ผ่านเกณฑ์
        </T>
        <T x={zoom(0.715)} y={268} size={16} fill={muted} anchor="middle">
          ไม่ผ่าน
        </T>
      </svg>
    );
  }

  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="ไม้บรรทัด cosine มากคือใกล้ กับ L2 น้อยคือใกล้" fontFamily="var(--rs-font)">
      <T x={x0 - 10} y={70} size={17} anchor="end" weight={600}>
        cosine
      </T>
      <T x={x0 - 10} y={92} size={16} anchor="end" fill={muted}>
        และ dot
      </T>
      <SketchLine seedKey="rl/cos" x1={x0} y1={70} x2={x1} y2={70} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="rl/cosArrow" x1={x1 - 60} y1={70} x2={x1 - 4} y2={70} stroke={accent} strokeWidth={2} />
      <T x={x0 + 6} y={44} size={16} fill={muted} anchor="start">
        ไกล
      </T>
      <T x={x1} y={44} size={16} fill={accent} anchor="end" weight={600}>
        ใกล้
      </T>
      <T x={x1} y={92} size={16} fill={muted} anchor="end">
        1
      </T>

      <T x={x0 - 10} y={210} size={17} anchor="end" weight={600}>
        L2
      </T>
      <SketchLine seedKey="rl/l2" x1={x0} y1={210} x2={x1} y2={210} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="rl/l2Arrow" x1={x0 + 60} y1={210} x2={x0 + 4} y2={210} stroke={warning} strokeWidth={2} />
      <T x={x0} y={184} size={16} fill={warning} anchor="start" weight={600}>
        ใกล้
      </T>
      <T x={x1} y={184} size={16} fill={muted} anchor="end">
        ไกล
      </T>
      <T x={x0} y={232} size={16} fill={muted} anchor="start">
        0
      </T>
    </svg>
  );
}

/** One slot of the product: a[i] × b[i], added up over all 1,024 slots. */
export function SlotMath() {
  const secondary = roleColour('secondary');
  const cell = (x: number, y: number, label: string, key: string, lit: boolean) => (
    <g key={key}>
      <SketchRect seedKey={`sm/${key}`} x={x} y={y} w={64} h={38} rounded stroke={lit ? secondary : MUTED} strokeWidth={lit ? 2 : 1.4} />
      <T x={x + 32} y={y + 19} size={16} fill={lit ? secondary : INK}>
        {label}
      </T>
    </g>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="สองแถวตัวเลขคูณกันช่องต่อช่องแล้วบวกเป็น dot" fontFamily="var(--rs-font)">
      {['a[0]', 'a[1]', 'a[2]', '…'].map((label, index) => cell(88 + index * 78, 44, label, `a${index}`, index === 0))}
      <T x={70} y={120} size={20} fill={secondary} weight={600}>
        ×
      </T>
      {['b[0]', 'b[1]', 'b[2]', '…'].map((label, index) => cell(88 + index * 78, 98, label, `b${index}`, index === 0))}
      <SketchLine seedKey="sm/down1" x1={120} y1={140} x2={120} y2={176} stroke={secondary} strokeWidth={1.6} />
      <T x={152} y={158} size={16} fill={secondary} anchor="start">
        คูณกันแล้วบวกทุกช่อง
      </T>
      <SketchRect seedKey="sm/out" x={88} y={186} w={252} h={48} rounded stroke={secondary} strokeWidth={2} fill={secondary} />
      <T x={214} y={210} size={17} fill={INK} weight={600}>
        dot = 0.838
      </T>
      <T x={214} y={262} size={16} fill={MUTED}>
        สองแถวยาว 1,024 ช่องเท่ากัน
      </T>
    </svg>
  );
}

/** The four scores sorted, cut after the second: top-2. */
export function RankList() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const rows = [
    { name: 'ฉันชอบกินพิซซ่าและพาสต้า', score: '0.838' },
    { name: 'ร้านอาหารอิตาเลียนเจ้านี้อร่อย', score: '0.805' },
    { name: 'วันนี้ฝนตกหนักมาก', score: '0.767' },
    { name: 'แมวกำลังนอนหลับบนโซฟา', score: '0.731' },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 460 320" role="img" aria-label="สี่คะแนนเรียงจากมากไปน้อย ตัดหลังแถวที่สอง" fontFamily="var(--rs-font)">
      {rows.map((row, index) => {
        const y = 34 + index * 62;
        const kept = index < 2;
        return (
          <g key={row.name}>
            <SketchRect seedKey={`rk/${index}`} x={22} y={y} w={316} h={46} rounded stroke={kept ? success : MUTED} strokeWidth={kept ? 2.2 : 1.4} />
            <T x={38} y={y + 23} size={16} fill={kept ? INK : MUTED} anchor="start">
              {row.name}
            </T>
            <T x={356} y={y + 23} size={16} fill={kept ? success : MUTED} anchor="start" weight={600}>
              {row.score}
            </T>
          </g>
        );
      })}
      <SketchLine seedKey="rk/cut" x1={18} y1={150} x2={402} y2={150} stroke={danger} strokeWidth={2} dashed />
      <T x={398} y={140} size={16} fill={danger} anchor="end" weight={600}>
        top-2
      </T>
      <T x={180} y={300} size={16} fill={MUTED}>
        สองแถวบนคือที่เก็บไว้ ที่เหลือตัดทิ้ง
      </T>
    </svg>
  );
}
