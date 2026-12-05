// Part 60's drawings: the RAG loop, the index box (vec_chunks), KNN distance bars, and the order slip (messages) that carries the context.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : 'var(--rs-font)'}
    >
      {children}
    </text>
  );
}

/** The four stages of RAG; the search stage is keyword in Part 59, embed + KNN here. */
export function RagLoop({ step }: { step: 'keyword' | 'swap' }) {
  const accent = roleColour('accent');
  const boxes = [
    { x: 14, w: 86, title: 'index', sub: 'embed' },
    { x: 112, w: 124, title: 'ค้น', sub: step === 'keyword' ? 'keyword' : 'embed + KNN' },
    { x: 248, w: 100, title: 'ใบสั่ง', sub: 'context' },
    { x: 360, w: 86, title: 'ตอบ', sub: 'LLM' },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ลูป RAG: index, ค้น, ใบสั่ง, ตอบ" fontFamily="var(--rs-font)">
      <T x={230} y={26} weight={600}>ลูป RAG</T>
      {boxes.map((box, index) => {
        const lit = index === 1;
        return (
          <g key={box.title}>
            <SketchRect
              seedKey={`rag/${index}`}
              x={box.x}
              y={70}
              w={box.w}
              h={76}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.7}
              fill={lit ? accent : undefined}
            />
            <T x={box.x + box.w / 2} y={98} weight={600}>{box.title}</T>
            <T x={box.x + box.w / 2} y={126} size={16} fill={lit ? INK : MUTED}>{box.sub}</T>
            {index < boxes.length - 1 ? (
              <SketchArrow
                seedKey={`rag/arrow/${index}`}
                x1={box.x + box.w + 3}
                y1={108}
                x2={boxes[index + 1]!.x - 3}
                y2={108}
                stroke={INK}
                strokeWidth={1.7}
              />
            ) : null}
          </g>
        );
      })}
      <T x={57} y={176} size={16} fill={MUTED}>ครั้งเดียว</T>
      <T x={174} y={176} size={16} fill={MUTED}>ทุกคำถาม</T>
      <SketchLine seedKey="rag/line" x1={30} y1={210} x2={430} y2={210} stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={230} y={246} size={16} fill={step === 'swap' ? accent : MUTED}>
        {step === 'keyword' ? 'Part 59: ค้นด้วย keyword (bigram)' : 'เปลี่ยนเฉพาะขั้นค้น: keyword → embed + KNN'}
      </T>
      <T x={230} y={282} size={16} fill={MUTED}>index เก็บครั้งเดียว · retrieve ทุกคำถาม</T>
    </svg>
  );
}

/** The five handbook cards on the left and the five vec_chunks rows on the right. */
export function IndexDesk({ step }: { step: 'cards' | 'rows' | 'labels' | 'danger' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const cards = ['#1 ลาพักร้อน', '#2 ลาป่วย', '#3 ประกัน', '#4 เบิกเดินทาง', '#5 ทำงานบ้าน'];
  const rows = ['1  hr  handbook', '2  hr  handbook', '3  hr  handbook', '4  hr  handbook', '5  hr  handbook'];
  const onlyLast = step === 'danger';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ดห้าใบกลายเป็นห้าแถวใน vec_chunks" fontFamily="var(--rs-font)">
      <T x={12} y={24} anchor="start" weight={600}>การ์ด 5 ใบ</T>
      <T x={448} y={24} anchor="end" weight={600}>
        {onlyLast ? 'vec_chunks: 1 แถว' : step === 'cards' ? 'vec_chunks: รอ embed' : 'vec_chunks: 5 แถว'}
      </T>
      {cards.map((card, index) => {
        const y = 50 + index * 42;
        const lit = index === 0 && step === 'rows';
        const bad = onlyLast && index === 4;
        const dim = onlyLast && index !== 4;
        return (
          <g key={card}>
            <SketchRect
              seedKey={`idx/card/${index}`}
              x={12}
              y={y}
              w={170}
              h={34}
              rounded
              stroke={bad ? danger : lit ? accent : dim ? MUTED : INK}
              strokeWidth={bad || lit ? 2.6 : 1.5}
              fill={bad ? danger : lit ? accent : undefined}
              dashed={dim}
            />
            <T x={24} y={y + 17} anchor="start" size={16} fill={dim ? MUTED : INK}>{card}</T>
            {onlyLast && index !== 4 ? <T x={174} y={y + 17} anchor="end" size={16} fill={MUTED}>✗</T> : null}
          </g>
        );
      })}
      {cards.map((_, index) => {
        const y = 50 + index * 42;
        const lit = index === 0 && step === 'rows';
        const labelLit = step === 'labels';
        const dim = onlyLast && index !== 4;
        const bad = onlyLast && index === 4;
        return (
          <g key={`row/${index}`}>
            <SketchRect
              seedKey={`idx/row/${index}`}
              x={252}
              y={y}
              w={196}
              h={34}
              rounded
              stroke={bad ? danger : lit || labelLit ? accent : dim || step === 'cards' ? MUTED : INK}
              strokeWidth={bad || lit || labelLit ? 2.4 : 1.4}
              dashed={step === 'cards' || dim}
            />
            <T x={264} y={y + 17} anchor="start" size={16} fill={dim ? danger : labelLit ? accent : INK} mono>
              {dim ? '✗' : step === 'cards' ? '?' : rows[index]}
            </T>
          </g>
        );
      })}
      {step === 'rows' ? (
        <SketchArrow seedKey="idx/pick" x1={184} y1={67} x2={248} y2={67} stroke={accent} strokeWidth={2.4} />
      ) : null}
      {step === 'cards' ? (
        <SketchArrow seedKey="idx/embed" x1={184} y1={67} x2={248} y2={67} stroke={MUTED} strokeWidth={1.6} dashed />
      ) : null}
      <T x={218} y={44} size={16} fill={MUTED}>{step === 'cards' ? 'embed' : step === 'rows' ? 'embed' : ''}</T>
      {step === 'labels' ? (
        <T x={350} y={292} size={16} fill={accent}>source + category ใช้กรองได้</T>
      ) : null}
      {onlyLast ? (
        <>
          <T x={230} y={284} size={16} fill={danger} weight={600}>DELETE ทุกครั้ง → เหลือใบสุดท้าย</T>
          <T x={230} y={308} size={16} fill={MUTED}>การ์ดใบอื่นหายจากคลัง</T>
        </>
      ) : null}
    </svg>
  );
}

const DISTANCES = [0.4927, 0.5287, 0.569, 0.5794, 0.6622];
const POINTS = [
  { id: 1, x: 68, y: 100 },
  { id: 2, x: 140, y: 115 },
  { id: 3, x: 185, y: 170 },
  { id: 4, x: 70, y: 225 },
  { id: 5, x: 145, y: 235 },
];

/** The question point, the five card points and the L2 distance bars. */
export function MatchDesk({ step }: { step: 'query' | 'knn' | 'sql' | 'distance' | 'noise' | 'wrong' | 'limit' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const warning = roleColour('warning');
  const showCircle = step === 'knn' || step === 'noise';
  const wrong = step === 'wrong';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="คำถามอยู่ใกล้การ์ดสองใบ และแถบระยะ L2 ของการ์ดห้าใบ" fontFamily="var(--rs-font)">
      <T x={12} y={24} anchor="start" weight={600}>แผนที่รสชาติ (ภาพย่อ)</T>
      <T x={448} y={24} anchor="end" weight={600}>distance: น้อย = ใกล้</T>
      {showCircle ? (
        <SketchEllipse seedKey="match/ring" cx={100} cy={160} w={128} h={128} stroke={accent} strokeWidth={2.2} dashed />
      ) : null}
      <SketchEllipse seedKey="match/q" cx={100} cy={160} w={24} h={24} stroke={accent} strokeWidth={2.6} fill={accent} />
      <T x={100} y={186} size={16} fill={accent} weight={600}>คำถาม</T>
      {POINTS.map((point) => {
        const top = point.id <= 2;
        const far = point.id === 3 || point.id === 5;
        const colour = wrong && far ? danger : showCircle && top ? accent : INK;
        return (
          <g key={point.id}>
            <SketchEllipse seedKey={`match/p/${point.id}`} cx={point.x} cy={point.y} w={18} h={18} stroke={colour} strokeWidth={top || wrong ? 2.4 : 1.6} />
            <T x={point.x + 15} y={point.y - 10} size={16} fill={colour} weight={top ? 600 : undefined}>#{point.id}</T>
          </g>
        );
      })}
      {DISTANCES.map((distance, index) => {
        const y = 62 + index * 42;
        const top = index < 2;
        const far = index === 2 || index === 4;
        const colour = wrong && far ? danger : step === 'noise' && index === 1 ? warning : top ? accent : MUTED;
        const width = Math.max(6, ((distance - 0.45) / 0.22) * 96);
        return (
          <g key={index}>
            <T x={252} y={y + 13} anchor="start" size={16} fill={colour} weight={top ? 600 : undefined}>#{index + 1}</T>
            <SketchRect seedKey={`match/bar/${index}`} x={278} y={y + 3} w={96} h={20} stroke={colour} strokeWidth={top || (wrong && far) ? 2 : 1.2} dashed={!top && !(wrong && far)} />
            <SketchRect seedKey={`match/fill/${index}`} x={278} y={y + 3} w={width} h={20} stroke="none" fill={colour} fillOpacity={0.18} />
            <T x={448} y={y + 13} anchor="end" size={16} fill={colour} mono>{distance.toFixed(4)}</T>
          </g>
        );
      })}
      {step === 'sql' ? (
        <T x={12} y={300} anchor="start" size={16} mono>MATCH ? · k = 2 · ORDER BY distance</T>
      ) : null}
      {step === 'distance' ? (
        <T x={12} y={300} anchor="start" size={16} fill={accent}>top-2 = ระยะสองอันแรก</T>
      ) : null}
      {step === 'noise' ? (
        <T x={12} y={300} anchor="start" size={16} fill={warning}>ใบ #2 ไม่ได้ตอบคำถาม</T>
      ) : null}
      {wrong ? (
        <T x={12} y={300} anchor="start" size={16} fill={danger}>หยิบ #3 กับ #5 (ไกลสุด) → ไม่พบข้อมูล</T>
      ) : null}
      {step === 'limit' ? (
        <>
          <T x={12} y={286} anchor="start" size={16} fill={MUTED}>แผนที่ 2D = ภาพย่อของ 1,024 มิติ</T>
          <T x={12} y={308} anchor="start" size={16} fill={danger}>ใกล้ ≠ ถูก: top-k อาจมีใบหลอก</T>
        </>
      ) : null}
    </svg>
  );
}

/** The two matched cards go into the order slip (messages), with or without the "use only this" note. */
export function OrderSlip({ step, danger = false }: { step: 'cards' | 'context' | 'guard' | 'noguard'; danger?: boolean }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const bad = danger || step === 'noguard';
  const showCards = step !== 'cards';
  const showGuard = step === 'guard';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ดสองใบถูกแนบในใบสั่งพร้อมคำสั่งใช้ข้อมูลนี้เท่านั้น" fontFamily="var(--rs-font)">
      <T x={12} y={24} anchor="start" weight={600}>การ์ดที่ค้นได้</T>
      <T x={236} y={24} weight={600}>ใบสั่ง (messages)</T>
      <T x={418} y={24} weight={600}>ครัว</T>
      {[0, 1].map((index) => {
        const y = 70 + index * 80;
        return (
          <g key={index}>
            <SketchRect seedKey={`slip/card/${index}`} x={12} y={y} w={150} h={64} rounded stroke={INK} strokeWidth={1.6} />
            <T x={24} y={y + 22} anchor="start" size={16} weight={600}>{`[${index + 1}]`}</T>
            <T x={48} y={y + 22} anchor="start" size={16}>{index === 0 ? 'ลาพักร้อน' : 'ลาป่วย'}</T>
            <T x={24} y={y + 46} anchor="start" size={16} fill={MUTED}>{index === 0 ? '10/15 วัน' : 'แจ้งหัวหน้า'}</T>
          </g>
        );
      })}
      <SketchRect seedKey="slip/slip" x={190} y={48} w={170} h={192} rounded stroke={bad ? roleColour('danger') : INK} strokeWidth={bad ? 2.6 : 1.8} />
      <T x={275} y={68} size={16} weight={600}>ใบสั่ง</T>
      <T x={204} y={100} anchor="start" size={16} fill={MUTED} mono>messages</T>
      {showCards ? (
        <>
          <T x={204} y={130} anchor="start" size={16}>[1] ลาพักร้อน 10/15</T>
          <T x={204} y={158} anchor="start" size={16}>[2] ลาป่วย 3 วัน</T>
        </>
      ) : (
        <>
          <SketchLine seedKey="slip/empty1" x1={204} y1={132} x2={346} y2={132} stroke={MUTED} strokeWidth={1.2} dashed />
          <SketchLine seedKey="slip/empty2" x1={204} y1={160} x2={346} y2={160} stroke={MUTED} strokeWidth={1.2} dashed />
        </>
      )}
      {showGuard ? (
        <T x={204} y={192} anchor="start" size={16} fill={accent} weight={600}>ใช้ข้อมูลนี้เท่านั้น</T>
      ) : bad ? (
        <T x={204} y={192} anchor="start" size={16} fill={roleColour('danger')} weight={600}>ไม่มีคำสั่ง</T>
      ) : (
        <SketchLine seedKey="slip/guard-empty" x1={204} y1={192} x2={346} y2={192} stroke={MUTED} strokeWidth={1.2} dashed />
      )}
      <T x={204} y={220} anchor="start" size={16}>ถาม: ลาพักร้อนกี่วัน</T>
      <SketchArrow seedKey="slip/in1" x1={164} y1={102} x2={188} y2={102} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="slip/in2" x1={164} y1={182} x2={188} y2={182} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="slip/to-llm" x1={362} y1={136} x2={388} y2={136} stroke={bad ? roleColour('danger') : INK} strokeWidth={1.8} />
      <SketchRect seedKey="slip/llm" x={390} y={100} w={58} h={74} rounded stroke={bad ? roleColour('danger') : INK} strokeWidth={bad ? 2.6 : 1.7} />
      <T x={419} y={126} size={16} weight={600}>ครัว</T>
      <T x={419} y={150} size={16} fill={MUTED}>LLM</T>
      {showGuard ? (
        <T x={230} y={286} size={16} fill={success} weight={600}>AI: 10 วัน/15 วัน</T>
      ) : bad ? (
        <>
          <T x={230} y={276} size={16} fill={roleColour('danger')} weight={600}>AI: 6 วัน</T>
          <T x={230} y={302} size={16} fill={MUTED}>ความรู้ตัวเอง ไม่ใช่คู่มือ</T>
        </>
      ) : (
        <T x={230} y={286} size={16} fill={MUTED}>ยังไม่ได้ตอบ</T>
      )}
    </svg>
  );
}
