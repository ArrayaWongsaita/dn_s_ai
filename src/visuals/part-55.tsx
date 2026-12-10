// Part 55's drawings: the handbook and its cards, the card-size trade-off, the seam
// (overlap), the cutting desk (page -> lines -> buffer), a word cut in half, and the
// five real chunk lengths against size 140.
// Labels are 17 px or more in a 480-wide viewBox: on a phone that is about 12.8 px,
// the smallest the check page allows.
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

const TOPICS = ['ลาพักร้อน', 'ลาป่วย', 'ประกัน', 'เดินทาง', 'ที่บ้าน'];
const TOPIC_COLOURS = ['primary', 'accent', 'success', 'secondary', 'warning'] as const;

/* ------------------------------------------------------------------ */
/* Topic 1: the handbook, one vector for the whole book, then cards    */
/* ------------------------------------------------------------------ */

export function Handbook({ step, highlight }: { step: 'question' | 'whole' | 'cut'; highlight?: 'average' | 'match' }) {
  const accent = roleColour('accent');
  return (
    <Svg
      label={
        step === 'question'
          ? 'คำถามเรื่องเบิกค่าเดินทางต้องถามทั้งคู่มือ 376 ตัวอักษร'
          : step === 'whole'
            ? 'คู่มือทั้งเล่มถูก embed เป็น vector เดียวที่เฉลี่ยห้าเรื่อง'
            : 'คู่มือถูกตัดเป็นการ์ดใบละเรื่อง แต่ละใบมี vector ของตัวเอง'
      }
    >
      {/* the handbook */}
      <SketchRect seedKey="hb/book" x={12} y={28} w={152} h={240} rounded stroke={INK} strokeWidth={1.8} />
      <T x={88} y={52} weight={700}>
        คู่มือ
      </T>
      {Array.from({ length: 6 }, (_, index) => (
        <SketchLine key={index} seedKey={`hb/line/${index}`} x1={26} y1={82 + index * 30} x2={150} y2={82 + index * 30} stroke={MUTED} strokeWidth={1.4} />
      ))}
      <T x={88} y={252} size={17} fill={MUTED}>
        6 บรรทัด
      </T>

      {/* the question */}
      <SketchRect seedKey="hb/question" x={12} y={284} w={176} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={100} y={312}>
        เบิกค่าเดินทาง?
      </T>

      {step === 'question' ? (
        <>
          <SketchArrow seedKey="hb/to-closed" x1={192} y1={312} x2={206} y2={282} stroke={accent} strokeWidth={2} dashed />
          <SketchRect seedKey="hb/closed" x={200} y={28} w={268} h={240} rounded stroke={INK} strokeWidth={1.8} />
          <T x={334} y={52} size={19} weight={700}>
            ทั้งเล่ม
          </T>
          <T x={334} y={158} size={44} fill={MUTED}>
            ?
          </T>
          <T x={334} y={232} size={17} fill={MUTED}>
            376 ตัวอักษร
          </T>
        </>
      ) : step === 'whole' ? (
        <>
          <SketchArrow seedKey="hb/to-whole" x1={192} y1={312} x2={206} y2={282} stroke={accent} strokeWidth={2} dashed />
          <SketchRect seedKey="hb/whole" x={200} y={28} w={268} h={240} rounded stroke={INK} strokeWidth={1.8} />
          <T x={334} y={52} size={19} weight={700}>
            ทั้งเล่ม
          </T>
          {TOPICS.map((topic, index) => {
            const column = index % 2;
            const row = Math.floor(index / 2);
            const x = 212 + column * 130;
            const y = 76 + row * 34;
            return (
              <g key={topic}>
                <SketchRect seedKey={`hb/chip/${index}`} x={x} y={y} w={120} h={26} rounded stroke={MUTED} strokeWidth={1.2} />
                <T x={x + 60} y={y + 13} size={17}>
                  {topic}
                </T>
              </g>
            );
          })}
          <SketchRect
            seedKey="hb/vector"
            x={212}
            y={188}
            w={244}
            h={26}
            rounded
            stroke={highlight === 'average' ? accent : INK}
            strokeWidth={highlight === 'average' ? 2.8 : 1.4}
            {...(highlight === 'average' ? { fill: accent, fillOpacity: 0.1 } : {})}
          />
          {TOPICS.map((topic, index) => (
            <SketchRect
              key={topic}
              seedKey={`hb/segment/${index}`}
              x={212 + index * 48.8}
              y={192}
              w={48.8}
              h={18}
              rounded
              stroke={roleColour(TOPIC_COLOURS[index]!)}
              strokeWidth={1.2}
              fill={roleColour(TOPIC_COLOURS[index]!)}
              fillOpacity={0.75}
            />
          ))}
          <T x={334} y={232} weight={highlight === 'average' ? 700 : undefined} fill={highlight === 'average' ? accent : INK}>
            vector เดียว
          </T>
          <T x={334} y={258} size={17} fill={accent}>
            ทุกเรื่องปนกัน
          </T>
          {highlight === 'average' ? (
            <T x={334} y={296} fill={accent} weight={700}>
              cosine 0.805
            </T>
          ) : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="hb/to-cards" x1={192} y1={312} x2={208} y2={250} stroke={accent} strokeWidth={2} dashed />
          {TOPICS.map((topic, index) => {
            const y = 24 + index * 62;
            const lit = highlight === 'match' && index === 3;
            const colour = roleColour(TOPIC_COLOURS[index]!);
            return (
              <g key={topic}>
                <SketchRect
                  seedKey={`hb/card/${index}`}
                  x={200}
                  y={y}
                  w={268}
                  h={50}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.8 : 1.6}
                  {...(lit ? { fill: accent, fillOpacity: 0.08 } : {})}
                />
                <T x={216} y={y + 25} anchor="start">
                  {topic}
                </T>
                <SketchEllipse seedKey={`hb/dot/${index}`} cx={448} cy={y + 25} w={16} h={16} stroke={colour} strokeWidth={2} fill={colour} fillOpacity={0.75} />
                {lit ? (
                  <T x={420} y={y + 25} size={17} anchor="end" fill={accent} weight={700}>
                    0.893
                  </T>
                ) : null}
              </g>
            );
          })}
          <T x={334} y={340} size={17} fill={MUTED}>
            1 ใบ = 1 vector
          </T>
        </>
      )}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: too big, too small, the three sizes, and the seam           */
/* ------------------------------------------------------------------ */

export type CardSizeState = 'three' | 'big' | 'small';

export function CardSize({ state }: { state: CardSizeState }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  if (state === 'three') {
    const cards = [
      { x: 10, title: 'ใหญ่ไป' },
      { x: 168, title: 'พอดี' },
      { x: 326, title: 'เล็กไป' },
    ];
    return (
      <Svg label="การ์ดสามขนาด: ใหญ่ไปหลายเรื่อง, พอดีเรื่องเดียว, เล็กไปไม่ครบเรื่อง">
        {cards.map((card) => (
          <T key={card.title} x={card.x + 72} y={40} size={19} weight={700}>
            {card.title}
          </T>
        ))}

        {/* too big */}
        <SketchRect seedKey="cs/three/big" x={10} y={58} w={144} h={252} rounded stroke={INK} strokeWidth={1.8} />
        {TOPICS.slice(0, 4).map((topic, index) => (
          <T key={topic} x={22} y={88 + index * 30} size={17} anchor="start">
            {topic}
          </T>
        ))}
        {[0, 1, 2, 3].map((index) => (
          <SketchRect
            key={index}
            seedKey={`cs/three/bigvec/${index}`}
            x={22 + index * 30}
            y={206}
            w={28}
            h={16}
            rounded
            stroke={roleColour(TOPIC_COLOURS[index]!)}
            strokeWidth={1.2}
            fill={roleColour(TOPIC_COLOURS[index]!)}
            fillOpacity={0.7}
          />
        ))}
        <T x={82} y={262} size={17} fill={danger} weight={600}>
          หลายเรื่อง
        </T>

        {/* just right */}
        <SketchRect seedKey="cs/three/fit" x={168} y={58} w={144} h={252} rounded stroke={INK} strokeWidth={1.8} />
        <T x={240} y={92} size={17}>
          ลาพักร้อน 10 วัน
        </T>
        <SketchLine seedKey="cs/three/fitline/0" x1={184} y1={120} x2={296} y2={120} stroke={MUTED} strokeWidth={1.4} />
        <SketchLine seedKey="cs/three/fitline/1" x1={184} y1={142} x2={296} y2={142} stroke={MUTED} strokeWidth={1.4} />
        {[0, 1, 2].map((index) => (
          <SketchRect
            key={index}
            seedKey={`cs/three/fitvec/${index}`}
            x={186 + index * 32}
            y={176}
            w={30}
            h={16}
            rounded
            stroke={accent}
            strokeWidth={1.2}
            fill={accent}
            fillOpacity={0.4}
          />
        ))}
        <T x={240} y={262} size={17} fill={ok} weight={600}>
          เรื่องเดียว
        </T>

        {/* too small */}
        <SketchRect seedKey="cs/three/small" x={326} y={58} w={144} h={252} rounded stroke={INK} strokeWidth={1.8} />
        <T x={398} y={92} size={17} fill={danger}>
          …10 วันต่อ
        </T>
        <SketchRect seedKey="cs/three/smallbox" x={342} y={118} w={112} h={52} rounded stroke={danger} strokeWidth={1.8} dashed />
        <T x={398} y={144} size={17} fill={danger}>
          หัวข้อ?
        </T>
        <T x={398} y={262} size={17} fill={danger} weight={600}>
          ขาดบริบท
        </T>
      </Svg>
    );
  }

  if (state === 'big') {
    return (
      <Svg label="การ์ดใหญ่ที่มีห้าเรื่องในใบเดียว vector จึงเป็นค่าเฉลี่ยที่เบลอ">
        <T x={240} y={40} size={19} weight={700}>
          ใหญ่ไป
        </T>
        <SketchRect seedKey="cs/big/card" x={40} y={58} w={400} h={252} rounded stroke={danger} strokeWidth={2.2} />
        {TOPICS.map((topic, index) => (
          <T key={topic} x={64} y={92 + index * 30} anchor="start">
            {topic}
          </T>
        ))}
        {TOPICS.map((topic, index) => (
          <SketchRect
            key={topic}
            seedKey={`cs/big/vec/${index}`}
            x={64 + index * 70.4}
            y={238}
            w={68}
            h={18}
            rounded
            stroke={roleColour(TOPIC_COLOURS[index]!)}
            strokeWidth={1.2}
            fill={roleColour(TOPIC_COLOURS[index]!)}
            fillOpacity={0.7}
          />
        ))}
        <T x={240} y={282} size={18} fill={danger} weight={700}>
          vector เบลอ
        </T>
      </Svg>
    );
  }

  return (
    <Svg label="การ์ดเล็กที่มีครึ่งประโยค ไม่มีหัวข้อให้รู้ว่าพูดเรื่องอะไร">
      <T x={240} y={40} size={19} weight={700}>
        เล็กไป
      </T>
      <SketchRect seedKey="cs/small/card" x={140} y={58} w={200} h={252} rounded stroke={danger} strokeWidth={2.2} />
      <T x={240} y={92} size={18} fill={danger}>
        …10 วันต่อ
      </T>
      <SketchRect seedKey="cs/small/missing" x={156} y={118} w={168} h={56} rounded stroke={danger} strokeWidth={1.8} dashed />
      <T x={240} y={146} size={17} fill={danger}>
        หัวข้อ?
      </T>
      <SketchLine seedKey="cs/small/line/0" x1={160} y1={200} x2={320} y2={200} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="cs/small/line/1" x1={160} y1={222} x2={320} y2={222} stroke={MUTED} strokeWidth={1.4} />
      <T x={240} y={262} size={18} fill={danger} weight={700}>
        ขาดบริบท
      </T>
      <T x={240} y={292} size={17} fill={danger}>
        ตอบไม่ได้
      </T>
    </Svg>
  );
}

export function Seam({ state }: { state: 'with' | 'without' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const bad = state === 'without';
  return (
    <Svg
      label={
        bad
          ? 'การ์ดสองใบที่ไม่มี overlap: หัวข้อ ลาพักร้อน อยู่ใบก่อน ตัวเลขอยู่ใบถัดไป'
          : 'การ์ดสองใบที่มี overlap: บรรทัดสุดท้าย การลาพักร้อน ถูกคัดลอกไปใบถัดไป'
      }
    >
      <T x={240} y={32} size={19} weight={700} fill={bad ? danger : INK}>
        {bad ? 'ไม่มี overlap' : 'overlap 1 บรรทัด'}
      </T>

      <SketchRect seedKey="sm/a" x={24} y={50} w={432} h={104} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.2 : 1.6} />
      <T x={40} y={72} size={17} anchor="start" fill={MUTED}>
        การ์ด 1
      </T>
      <T x={40} y={104} anchor="start" fill={MUTED}>
        …
      </T>
      <T x={40} y={134} anchor="start" fill={accent} weight={600}>
        การลาพักร้อน
      </T>

      <SketchRect seedKey="sm/b" x={24} y={200} w={432} h={104} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.2 : 1.6} />
      <T x={40} y={222} size={17} anchor="start" fill={MUTED}>
        การ์ด 2
      </T>

      {bad ? (
        <>
          <T x={40} y={246} anchor="start">
            พนักงานใหม่มีสิทธิ 10 วัน
          </T>
          <T x={40} y={276} anchor="start" fill={MUTED}>
            …
          </T>
          <SketchArrow seedKey="sm/gap" x1={240} y1={156} x2={240} y2={196} stroke={danger} strokeWidth={2.2} dashed />
          <T x={262} y={176} size={20} fill={danger} weight={700}>
            ?
          </T>
          <T x={240} y={332} size={18} fill={danger} weight={700}>
            ไม่มีคำว่า ลาพักร้อน
          </T>
        </>
      ) : (
        <>
          <T x={40} y={246} anchor="start" fill={accent} weight={600}>
            การลาพักร้อน
          </T>
          <T x={40} y={276} anchor="start">
            พนักงานใหม่มีสิทธิ 10 วัน
          </T>
          <SketchArrow seedKey="sm/copy" x1={436} y1={134} x2={436} y2={246} stroke={accent} strokeWidth={2.2} dashed />
          <T x={420} y={176} size={17} anchor="end" fill={accent}>
            คัดลอก
          </T>
          <T x={240} y={332} size={17} fill={MUTED}>
            บรรทัดสุดท้ายซ้ำบนใบใหม่
          </T>
        </>
      )}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the cutting desk: the page, its lines, then the buffer      */
/* ------------------------------------------------------------------ */

export type CuttingStep = 'page' | 'split' | 'buffer';

const DOC_LINES = ['นโยบายการลางานของบริษัท', 'ลาพักร้อน 10 วัน', 'ลาป่วย 3 วัน', 'ประกัน 120 วัน', 'เบิกค่าเดินทาง', 'ทำงานที่บ้าน'];

export function CuttingDesk({ step }: { step: CuttingStep }) {
  const accent = roleColour('accent');
  return (
    <Svg
      label={
        step === 'page'
          ? 'เอกสารหกบรรทัดบนโต๊ะตัด'
          : step === 'split'
            ? 'เอกสารถูกแยกเป็นหกบรรทัด'
            : 'บรรทัดถูกเติมลง buffer ใบที่กำลังเขียน'
      }
    >
      {step === 'page' ? (
        <>
          <SketchRect seedKey="cd/page" x={12} y={12} w={456} h={172} rounded stroke={INK} strokeWidth={1.8} />
          {DOC_LINES.map((line, index) => (
            <T key={line} x={28} y={32 + index * 26} size={17} anchor="start">
              {line}
            </T>
          ))}
        </>
      ) : (
        <>
          {DOC_LINES.map((line, index) => (
            <g key={line}>
              <SketchRect seedKey={`cd/strip/${index}`} x={20} y={20 + index * 26} w={440} h={22} rounded stroke={MUTED} strokeWidth={1.2} />
              <T x={32} y={31 + index * 26} size={17} anchor="start">
                {line}
              </T>
            </g>
          ))}
        </>
      )}

      {step === 'buffer' ? (
        <>
          <SketchArrow seedKey="cd/fill" x1={240} y1={178} x2={240} y2={192} stroke={accent} strokeWidth={2} />
          <T x={262} y={185} size={17} anchor="start" fill={accent}>
            เติม
          </T>
          <SketchRect seedKey="cd/buffer" x={12} y={196} w={456} h={136} rounded stroke={accent} strokeWidth={2.2} />
          <T x={240} y={218} weight={700}>
            buffer
          </T>
          <SketchRect seedKey="cd/line/0" x={28} y={236} w={200} h={22} rounded stroke={MUTED} strokeWidth={1.2} />
          <T x={36} y={247} size={17} anchor="start">
            ลาพักร้อน 10 วัน
          </T>
          <SketchRect seedKey="cd/line/1" x={28} y={268} w={200} h={22} rounded stroke={MUTED} strokeWidth={1.2} />
          <T x={36} y={279} size={17} anchor="start">
            ลาป่วย 3 วัน
          </T>
          <SketchRect seedKey="cd/gauge" x={250} y={270} w={190} h={14} rounded stroke={accent} strokeWidth={1.6} />
          <SketchLine seedKey="cd/tick0" x1={250} y1={264} x2={250} y2={280} stroke={accent} strokeWidth={1.6} />
          <SketchLine seedKey="cd/tick1" x1={440} y1={264} x2={440} y2={280} stroke={accent} strokeWidth={1.6} />
          <T x={345} y={252} size={17} fill={accent}>
            size 140
          </T>
          <T x={240} y={316} size={17} fill={accent}>
            ใบที่กำลังเขียน
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Mistakes: a word cut in half, and the real lengths against 140       */
/* ------------------------------------------------------------------ */

export function NaiveCut() {
  const danger = roleColour('danger');
  return (
    <Svg label="ตัดด้วยจำนวนตัวอักษรล้วน ทำให้คำว่า แนบ ถูกผ่าครึ่ง">
      <T x={240} y={32} size={19} weight={700} fill={danger}>
        ตัดกลางคำ
      </T>
      <T x={24} y={84} size={17} anchor="start" fill={MUTED}>
        ใบ 1
      </T>
      <T x={270} y={84} size={17} anchor="start" fill={MUTED}>
        ใบ 2
      </T>
      <SketchRect seedKey="nc/a" x={12} y={100} w={210} h={120} rounded stroke={danger} strokeWidth={2.2} />
      <T x={210} y={160} size={20} anchor="end">
        …และแ
      </T>
      <SketchRect seedKey="nc/b" x={258} y={100} w={210} h={120} rounded stroke={danger} strokeWidth={2.2} />
      <T x={270} y={160} size={20} anchor="start">
        นบใบรับรอง…
      </T>
      {[0, 1, 2, 3, 4].map((index) => (
        <SketchLine
          key={index}
          seedKey={`nc/zig/${index}`}
          x1={index % 2 === 0 ? 224 : 246}
          y1={100 + index * 24}
          x2={index % 2 === 0 ? 246 : 224}
          y2={124 + index * 24}
          stroke={danger}
          strokeWidth={2.4}
        />
      ))}
      <T x={240} y={270} size={18} fill={danger} weight={700}>
        คำว่า แนบ ถูกผ่าครึ่ง
      </T>
    </Svg>
  );
}

const LENGTHS = [98, 146, 141, 137, 135];
const SIZE = 140;
const MAX = 160;
const X0 = 64;
const X1 = 440;
const px = (value: number) => X0 + (value / MAX) * (X1 - X0);

export function SizeCap() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg label="ความยาวจริงของห้าใบ: 98, 146, 141, 137, 135 ตัวอักษร เทียบเส้น size 140">
      <T x={px(SIZE)} y={38} size={17} fill={accent} weight={700}>
        140
      </T>
      <SketchLine seedKey="sc/limit" x1={px(SIZE)} y1={50} x2={px(SIZE)} y2={232} stroke={accent} strokeWidth={2} dashed />
      {LENGTHS.map((length, index) => {
        const y = 66 + index * 34;
        const end = px(length);
        const over = end > px(SIZE);
        return (
          <g key={length}>
            <T x={56} y={y + 9} size={17} anchor="end">
              ใบ {index + 1}
            </T>
            <SketchRect
              seedKey={`sc/base/${index}`}
              x={X0}
              y={y}
              w={Math.min(end, px(SIZE)) - X0}
              h={18}
              rounded
              stroke={INK}
              strokeWidth={1.2}
              fill={roleColour('primary')}
              fillOpacity={0.18}
            />
            {over ? (
              <SketchRect
                seedKey={`sc/over/${index}`}
                x={px(SIZE)}
                y={y}
                w={end - px(SIZE)}
                h={18}
                rounded
                stroke={danger}
                strokeWidth={1.8}
                fill={danger}
                fillOpacity={0.3}
              />
            ) : null}
            <T x={X0 + 8} y={y + 9} size={17} anchor="start">
              {length}
            </T>
          </g>
        );
      })}
      <SketchLine seedKey="sc/axis" x1={X0} y1={232} x2={X1} y2={232} stroke={MUTED} strokeWidth={1.4} />
    </Svg>
  );
}
