// Part 55's drawings: the staff handbook cut into topic cards (chunks), the card sizes
// (too big / just right / too small) and the cutting desk (lines -> buffer -> cards).
// Every label is at least 16 px: on a phone the figure is about 0.7 of its viewBox, so 16 → ~12 px.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 360" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

const TOPICS = ['ลาพักร้อน', 'ลาป่วย', 'ประกันสุขภาพ', 'เบิกค่าเดินทาง', 'ทำงานที่บ้าน'];
const SHORT_TOPICS = ['ลาพักร้อน', 'ลาป่วย', 'ประกัน', 'เดินทาง', 'ที่บ้าน'];
const TOPIC_COLOURS = ['primary', 'accent', 'success', 'secondary', 'warning'] as const;

/* ------------------------------------------------------------------ */
/* Topic 1: the handbook and its cards                                 */
/* ------------------------------------------------------------------ */

export function Handbook({ step, highlight }: { step: 'whole' | 'cut'; highlight?: 'blur' | 'card' }) {
  const accent = roleColour('accent');
  return (
    <Svg label="คู่มือพนักงานของร้านถูกตัดเป็นการ์ดใบละเรื่อง แต่ละการ์ดมี vector ของตัวเอง">
      {/* the handbook */}
      <SketchRect seedKey="hb/book" x={12} y={30} w={150} h={228} rounded stroke={INK} strokeWidth={1.8} />
      <T x={87} y={54} weight={700}>
        คู่มือพนักงาน
      </T>
      {Array.from({ length: 6 }, (_, index) => (
        <SketchLine key={index} seedKey={`hb/line/${index}`} x1={26} y1={84 + index * 28} x2={148} y2={84 + index * 28} stroke={MUTED} strokeWidth={1.4} />
      ))}
      <T x={87} y={246} size={17} fill={MUTED}>
        6 บรรทัด
      </T>

      {/* the question */}
      <SketchRect seedKey="hb/question" x={12} y={276} w={176} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={100} y={308}>
        ลาพักร้อนกี่วัน?
      </T>

      {step === 'whole' ? (
        <>
          <SketchArrow seedKey="hb/to-whole" x1={166} y1={144} x2={194} y2={144} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="hb/whole" x={200} y={50} w={268} h={220} rounded stroke={INK} strokeWidth={1.8} />
          <T x={334} y={74} size={19} weight={700}>
            ทั้งเล่ม
          </T>
          {TOPICS.map((topic, index) => {
            const column = index % 2;
            const row = Math.floor(index / 2);
            const x = 212 + column * 132;
            const y = 92 + row * 34;
            return (
              <g key={topic}>
                <SketchRect seedKey={`hb/chip/${index}`} x={x} y={y} w={124} h={28} rounded stroke={MUTED} strokeWidth={1.2} />
                <T x={x + 62} y={y + 14} size={17}>
                  {topic}
                </T>
              </g>
            );
          })}
          {TOPICS.map((topic, index) => (
            <SketchRect
              key={topic}
              seedKey={`hb/mix/${index}`}
              x={212 + index * 50}
              y={196}
              w={46}
              h={24}
              rounded
              stroke={roleColour(TOPIC_COLOURS[index]!)}
              strokeWidth={1.4}
              fill={roleColour(TOPIC_COLOURS[index]!)}
              fillOpacity={0.35}
            />
          ))}
          <T x={334} y={250} fill={accent} weight={600}>
            ทุกเรื่องปนกัน
          </T>
          {highlight === 'blur' ? (
            <>
              <T x={334} y={290} size={17} fill={accent}>
                ค่าเฉลี่ยของทุกเรื่อง
              </T>
            </>
          ) : null}
          <SketchArrow seedKey="hb/q-whole" x1={188} y1={300} x2={206} y2={246} stroke={accent} strokeWidth={1.8} dashed />
        </>
      ) : (
        <>
          <SketchArrow seedKey="hb/to-cards" x1={166} y1={144} x2={194} y2={144} stroke={accent} strokeWidth={2.4} />
          {TOPICS.map((topic, index) => {
            const y = 36 + index * 60;
            const lit = highlight === 'card' && index === 0;
            const colour = roleColour(TOPIC_COLOURS[index]!);
            return (
              <g key={topic}>
                <SketchRect
                  seedKey={`hb/card/${index}`}
                  x={200}
                  y={y}
                  w={268}
                  h={48}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.8 : 1.6}
                  fill={lit ? accent : undefined}
                  fillOpacity={lit ? 0.08 : undefined}
                />
                <T x={214} y={y + 24} anchor="start">
                  {topic}
                </T>
                <SketchEllipse seedKey={`hb/dot/${index}`} cx={444} cy={y + 24} w={16} h={16} stroke={lit ? accent : colour} strokeWidth={2} fill={colour} fillOpacity={0.7} />
                {lit ? (
                  <T x={408} y={y + 24} size={17} fill={accent} weight={600}>
                    ใกล้
                  </T>
                ) : null}
              </g>
            );
          })}
          <T x={334} y={342} size={17} fill={MUTED}>
            จุดสี = vector ของการ์ดใบนั้น
          </T>
          <SketchArrow seedKey="hb/q-card" x1={188} y1={300} x2={206} y2={84} stroke={accent} strokeWidth={1.8} dashed />
        </>
      )}

    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: card sizes and the seam                                    */
/* ------------------------------------------------------------------ */

export type CardSizesState = 'three' | 'big' | 'small' | 'overlap' | 'noOverlap' | 'naive' | 'compare';

export function CardSizes({ state }: { state: CardSizesState }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  if (state === 'three' || state === 'big' || state === 'small') {
    const big = state !== 'small';
    const small = state !== 'big';
    const three = state === 'three';
    const cardX = three ? [14, 168, 322] : [60];
    const cardW = three ? 144 : 360;
    return (
      <Svg label="การ์ดสามขนาด: ใหญ่ไป หลายเรื่องในใบเดียว, พอดี เรื่องเดียว, เล็กไป ไม่มีบริบท">
        {three ? (
          <>
            <T x={86} y={44} size={19} weight={700}>
              ใหญ่ไป
            </T>
            <T x={240} y={44} size={19} weight={700}>
              พอดี
            </T>
            <T x={394} y={44} size={19} weight={700}>
              เล็กไป
            </T>
          </>
        ) : (
          <T x={240} y={44} size={19} weight={700} fill={big ? INK : danger}>
            {big ? 'ใหญ่ไป' : 'เล็กไป'}
          </T>
        )}

        {cardX.map((x, index) => {
          const isBig = three ? index === 0 : big;
          const isSmall = three ? index === 2 : small;
          const isJust = three && index === 1;
          return (
            <g key={x}>
              <SketchRect
                seedKey={`cs/card/${x}`}
                x={x}
                y={64}
                w={cardW}
                h={250}
                rounded
                stroke={isSmall ? danger : INK}
                strokeWidth={isSmall || isBig ? 2 : 1.6}
              />
              {isBig ? (
                <>
                  {(three ? SHORT_TOPICS : TOPICS).map((topic, row) => (
                    <g key={topic}>
                      <SketchLine seedKey={`cs/bigline/${x}/${row}`} x1={x + 12} y1={92 + row * 28} x2={x + 34} y2={92 + row * 28} stroke={MUTED} strokeWidth={1.4} />
                      <T x={x + 42} y={92 + row * 28} anchor="start" size={17}>
                        {topic}
                      </T>
                    </g>
                  ))}
                  {TOPICS.map((topic, cell) => (
                    <SketchRect
                      key={topic}
                      seedKey={`cs/bigvec/${x}/${cell}`}
                      x={x + 12 + cell * 24}
                      y={224}
                      w={22}
                      h={18}
                      rounded
                      stroke={roleColour(TOPIC_COLOURS[cell]!)}
                      strokeWidth={1.2}
                      fill={roleColour(TOPIC_COLOURS[cell]!)}
                      fillOpacity={0.35}
                    />
                  ))}
                  <T x={x + cardW / 2} y={260} size={17}>
                    หลายเรื่อง
                  </T>
                  <T x={x + cardW / 2} y={286} size={17} fill={accent} weight={600}>
                    vector เบลอ
                  </T>
                </>
              ) : null}
              {isJust ? (
                <>
                  <T x={x + cardW / 2} y={110} size={17}>
                    ลาพักร้อน 10 วัน
                  </T>
                  {[0, 1, 2].map((cell) => (
                    <SketchRect
                      key={cell}
                      seedKey={`cs/justvec/${x}/${cell}`}
                      x={x + 36 + cell * 26}
                      y={224}
                      w={24}
                      h={18}
                      rounded
                      stroke={accent}
                      strokeWidth={1.2}
                      fill={accent}
                      fillOpacity={0.3}
                    />
                  ))}
                  <T x={x + cardW / 2} y={260} size={17}>
                    เรื่องเดียว
                  </T>
                  <T x={x + cardW / 2} y={286} size={17} fill={ok} weight={600}>
                    vector ชัด
                  </T>
                </>
              ) : null}
              {isSmall ? (
                <>
                  <T x={x + cardW / 2} y={104} size={17} fill={danger}>
                    …10 วันต่อ
                  </T>
                  <SketchRect seedKey={`cs/missing/${x}`} x={x + 16} y={132} w={cardW - 32} h={60} rounded stroke={danger} strokeWidth={1.8} dashed />
                  <T x={x + cardW / 2} y={162} size={17} fill={danger}>
                    หัวข้อ?
                  </T>
                  <T x={x + cardW / 2} y={230} size={17} fill={danger}>
                    ขาดบริบท
                  </T>
                  <T x={x + cardW / 2} y={260} size={17} fill={danger} weight={600}>
                    ตอบไม่ได้
                  </T>
                </>
              ) : null}
            </g>
          );
        })}
      </Svg>
    );
  }

  if (state === 'overlap' || state === 'noOverlap') {
    const bad = state === 'noOverlap';
    return (
      <Svg label={bad ? 'การ์ดสองใบที่ไม่มี overlap: หัวข้อกับตัวเลขอยู่คนละใบ' : 'การ์ดสองใบที่มี overlap: บรรทัดสุดท้ายถูกคัดลอกไปใบถัดไป'}>
        <T x={240} y={34} size={19} weight={700} fill={bad ? danger : INK}>
          {bad ? 'ไม่มี overlap' : 'overlap 1 บรรทัด'}
        </T>
        <SketchRect seedKey="cs/a" x={40} y={56} w={400} h={104} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.2 : 1.6} />
        <T x={56} y={78} anchor="start" size={17} fill={MUTED}>
          การ์ด 1
        </T>
        <T x={56} y={116} anchor="start">
          {bad ? 'การลาพักร้อน' : '…ลาพักร้อน 10 วัน'}
        </T>
        {bad ? null : (
          <T x={56} y={142} anchor="start" fill={accent} weight={600}>
            …ลาป่วย 3 วัน
          </T>
        )}
        <SketchRect seedKey="cs/b" x={40} y={196} w={400} h={104} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.2 : 1.6} />
        <T x={56} y={218} anchor="start" size={17} fill={MUTED}>
          การ์ด 2
        </T>
        {bad ? (
          <>
            <T x={56} y={250} anchor="start">
              พนักงานใหม่มีสิทธิ 10 วัน
            </T>
            <SketchArrow seedKey="cs/gap" x1={240} y1={162} x2={240} y2={194} stroke={danger} strokeWidth={2.4} dashed />
            <T x={240} y={178} fill={danger} weight={700}>
              ?
            </T>
            <T x={240} y={324} fill={danger} weight={600}>
              ไม่มีคำว่า ลาพักร้อน
            </T>
          </>
        ) : (
          <>
            <T x={56} y={250} anchor="start" fill={accent} weight={600}>
              …ลาป่วย 3 วัน
            </T>
            <T x={56} y={276} anchor="start">
              …ประกัน 120 วัน
            </T>
            <SketchArrow seedKey="cs/copy" x1={440} y1={142} x2={440} y2={250} stroke={accent} strokeWidth={2.2} dashed />
            <T x={420} y={178} anchor="end" size={17} fill={accent}>
              คัดลอก
            </T>
            <T x={240} y={324} size={17} fill={MUTED}>
              บรรทัดสุดท้ายซ้ำบนใบใหม่
            </T>
          </>
        )}
      </Svg>
    );
  }

  if (state === 'naive') {
    return (
      <Svg label="ตัดด้วยจำนวนตัวอักษรล้วน ๆ ทำให้คำว่า แนบ ถูกผ่าครึ่ง">
        <T x={240} y={34} size={19} weight={700} fill={danger}>
          ตัดกลางคำ
        </T>
        <SketchRect seedKey="cs/na" x={14} y={90} w={210} h={150} rounded stroke={danger} strokeWidth={2.2} />
        <T x={119} y={72} size={17} fill={MUTED}>
          การ์ด 1
        </T>
        <T x={119} y={170} size={24}>
          …และแ
        </T>
        <SketchRect seedKey="cs/nb" x={256} y={90} w={210} h={150} rounded stroke={danger} strokeWidth={2.2} />
        <T x={361} y={72} size={17} fill={MUTED}>
          การ์ด 2
        </T>
        <T x={361} y={170} size={20}>
          นบใบรับรอง…
        </T>
        <SketchLine seedKey="cs/zig1" x1={240} y1={90} x2={226} y2={120} stroke={danger} strokeWidth={2.4} />
        <SketchLine seedKey="cs/zig2" x1={226} y1={120} x2={252} y2={150} stroke={danger} strokeWidth={2.4} />
        <SketchLine seedKey="cs/zig3" x1={252} y1={150} x2={228} y2={180} stroke={danger} strokeWidth={2.4} />
        <SketchLine seedKey="cs/zig4" x1={228} y1={180} x2={250} y2={210} stroke={danger} strokeWidth={2.4} />
        <SketchLine seedKey="cs/zig5" x1={250} y1={210} x2={232} y2={240} stroke={danger} strokeWidth={2.4} />
      </Svg>
    );
  }

  // compare: a person cuts by topic, the code cuts by lines and 140 characters
  return (
    <Svg label="คนตัดการ์ดตามหัวข้อ ส่วนโค้ดตัดตามบรรทัดและความยาว 140 ตัวอักษร">
      <SketchRect seedKey="cs/person" x={14} y={64} w={214} h={250} rounded stroke={INK} strokeWidth={1.6} />
      <T x={121} y={88} size={18} weight={700}>
        คนตัด
      </T>
      {['ลาพักร้อน', 'ลาป่วย', 'ประกัน'].map((topic, index) => (
        <g key={topic}>
          <SketchRect seedKey={`cs/pt/${index}`} x={31} y={120 + index * 44} w={180} h={32} rounded stroke={MUTED} strokeWidth={1.2} />
          <T x={121} y={136 + index * 44} size={17}>
            {topic}
          </T>
        </g>
      ))}
      <T x={121} y={276} size={17} fill={ok} weight={600}>
        ตามหัวข้อ
      </T>
      <SketchRect seedKey="cs/code" x={252} y={64} w={214} h={250} rounded stroke={INK} strokeWidth={1.6} />
      <T x={359} y={88} size={18} weight={700}>
        โค้ด
      </T>
      <SketchRect seedKey="cs/ruler" x={270} y={120} w={178} h={14} rounded stroke={accent} strokeWidth={1.4} />
      <T x={430} y={112} size={17} fill={accent}>
        140
      </T>
      {[0, 1, 2].map((index) => (
        <SketchRect key={index} seedKey={`cs/cl/${index}`} x={270} y={160 + index * 36} w={178} h={24} rounded stroke={MUTED} strokeWidth={1.2} />
      ))}
      <T x={359} y={276} size={17} fill={accent} weight={600}>
        ตามบรรทัด/140
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the cutting desk                                           */
/* ------------------------------------------------------------------ */

export type CuttingStep = 'cut' | 'lines' | 'buffer' | 'overlap' | 'long';

export function CuttingDesk({ step }: { step: CuttingStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  if (step === 'overlap') {
    return (
      <Svg label="buffer ใหม่เริ่มด้วยบรรทัดสุดท้ายของใบก่อน แล้วต่อด้วยบรรทัดนี้">
        <SketchRect seedKey="cd/oa" x={30} y={50} w={420} h={100} rounded stroke={INK} strokeWidth={1.6} />
        <T x={46} y={72} anchor="start" size={17} fill={MUTED}>
          การ์ดก่อน
        </T>
        <T x={46} y={108} anchor="start">
          …ลาพักร้อน 10 วัน
        </T>
        <T x={46} y={134} anchor="start" fill={accent} weight={600}>
          …ลาป่วย 3 วัน
        </T>
        <SketchRect seedKey="cd/ob" x={30} y={190} w={420} h={100} rounded stroke={INK} strokeWidth={1.6} />
        <T x={46} y={212} anchor="start" size={17} fill={MUTED}>
          การ์ดใหม่
        </T>
        <T x={46} y={248} anchor="start" fill={accent} weight={600}>
          …ลาป่วย 3 วัน
        </T>
        <T x={46} y={274} anchor="start">
          …ประกัน 120 วัน
        </T>
        <SketchArrow seedKey="cd/copy" x1={430} y1={134} x2={430} y2={248} stroke={accent} strokeWidth={2.2} dashed />
        <T x={410} y={178} anchor="end" size={17} fill={accent}>
          คัดลอก
        </T>
        <T x={240} y={330} mono fill={accent} weight={600}>
          buffer = [last, line]
        </T>
      </Svg>
    );
  }

  if (step === 'long') {
    return (
      <Svg label="size 140 เป็นเป้า ไม่ใช่เพดาน: บรรทัดเดียวยาว 376 ตัวอักษรก็ยังถูกเก็บทั้งบรรทัด">
        <SketchRect seedKey="cd/ruler" x={30} y={50} w={140} h={14} rounded stroke={accent} strokeWidth={1.4} />
        <T x={100} y={40} size={17} fill={accent}>
          140
        </T>
        <SketchRect seedKey="cd/longcard" x={30} y={78} w={420} h={160} rounded stroke={danger} strokeWidth={2.2} />
        {Array.from({ length: 12 }, (_, index) => (
          <SketchLine key={index} seedKey={`cd/long/${index}`} x1={44 + index * 33} y1={132} x2={44 + index * 33 + 22} y2={132} stroke={index < 4 ? MUTED : danger} strokeWidth={1.6} />
        ))}
        <T x={420} y={104} size={18} fill={danger} weight={700}>
          376
        </T>
        <T x={240} y={174} size={17} fill={danger}>
          บรรทัดเดียวยาว 376 ตัวอักษร
        </T>
        <T x={240} y={276} size={17} fill={danger} weight={600}>
          ทั้งบรรทัดถูกเก็บเป็นใบเดียว
        </T>
      </Svg>
    );
  }

  const showBuffer = step !== 'lines';
  const showCards = step !== 'lines';
  return (
    <Svg label="ตัดคู่มือตามบรรทัด เติม buffer จนเกิน 140 แล้วปิดเป็นการ์ด">
      {/* the handbook lines */}
      <g>
        {['หัวข้อ', 'ลาพักร้อน', 'ลาป่วย', 'ประกัน', 'เดินทาง', 'ที่บ้าน'].map((label, index) => (
          <g key={label}>
            <SketchRect seedKey={`cd/line/${index}`} x={10} y={44 + index * 36} w={148} h={26} rounded stroke={MUTED} strokeWidth={1.2} />
            <T x={18} y={57 + index * 36} anchor="start" size={17}>
              {label}
            </T>
          </g>
        ))}
        <SketchLine seedKey="cd/cutline" x1={166} y1={36} x2={166} y2={260} stroke={accent} strokeWidth={1.8} dashed />
        <T x={88} y={300} size={17} fill={accent}>
          ตัดตรงบรรทัด
        </T>
        <SketchArrow seedKey="cd/to-cut" x1={120} y1={288} x2={160} y2={272} stroke={accent} strokeWidth={1.6} dashed />
      </g>

      {/* the buffer */}
      <g opacity={showBuffer ? 1 : 0.18}>
        <SketchRect seedKey="cd/buffer" x={184} y={64} w={132} h={190} rounded stroke={step === 'buffer' ? accent : INK} strokeWidth={step === 'buffer' ? 2.8 : 1.6} />
        <T x={250} y={86} weight={700}>
          buffer
        </T>
        {step === 'buffer' ? (
          <>
            <SketchRect seedKey="cd/meter" x={196} y={102} w={108} h={12} rounded stroke={danger} strokeWidth={1.4} />
            <SketchRect seedKey="cd/meterfill" x={196} y={102} w={108} h={12} rounded stroke={danger} strokeWidth={0} fill={danger} fillOpacity={0.35} />
            <T x={250} y={126} size={17} fill={danger} weight={600}>
              146 / 140
            </T>
          </>
        ) : null}
        {[0, 1].map((index) => (
          <SketchRect key={index} seedKey={`cd/bline/${index}`} x={196} y={(step === 'buffer' ? 150 : 120) + index * 30} w={108} h={22} rounded stroke={MUTED} strokeWidth={1.2} />
        ))}
        {step === 'buffer' ? (
          <T x={250} y={224} size={17} fill={danger}>
            เกิน 140
          </T>
        ) : null}
        <T x={250} y={276} size={17} fill={accent}>
          การ์ดที่กำลังเขียน
        </T>
      </g>

      <SketchArrow seedKey="cd/in" x1={162} y1={144} x2={182} y2={144} stroke={accent} strokeWidth={2} />
      <SketchArrow seedKey="cd/out" x1={318} y1={144} x2={338} y2={144} stroke={accent} strokeWidth={2} />

      {/* the finished cards */}
      <g opacity={showCards ? 1 : 0.18}>
        {[0, 1, 2].map((index) => {
          const y = 60 + index * 90;
          return (
            <g key={index}>
              <SketchRect seedKey={`cd/card/${index}`} x={340} y={y} w={128} h={76} rounded stroke={INK} strokeWidth={1.4} />
              <T x={404} y={y + 24} size={17}>
                การ์ด {index + 1}
              </T>
              <T x={404} y={y + 50} size={17} mono fill={MUTED}>
                #{index + 1}
              </T>
            </g>
          );
        })}
      </g>

      <T x={240} y={342} size={18} fill={accent} weight={600}>
        บรรทัด → buffer → การ์ด
      </T>
    </Svg>
  );
}
