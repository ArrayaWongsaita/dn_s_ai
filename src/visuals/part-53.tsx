// Part 53's drawings: the keyword search that misses a paraphrase, the flavour map that turns a
// sentence into a point, the vector card that shows one text's 1,024 numbers, the /embeddings
// counter that returns one card per text, and the shelf that keeps those cards for reuse.
// Every label is at least 18 px: on a phone the figure is about 0.7 of its viewBox, so 18 → ~12.8 px.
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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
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

function Svg({ label, h = 330, children }: { label: string; h?: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: the keyword search that misses a paraphrase                */
/* ------------------------------------------------------------------ */

/** The menu, and two searches: the exact word finds a dish, the paraphrase finds nothing. */
export function MenuSearch() {
  const ok = roleColour('success');
  const danger = roleColour('danger');

  return (
    <Svg h={270} label="ค้นเมนูด้วยคำตรงตัว: includes พิซซ่า เจอ 1 จาน แต่ ของกินแป้งกับชีส ไม่พบ">
      <T x={16} y={20} anchor="start" weight={700}>
        ค้นด้วยคำ
      </T>
      <SketchRect seedKey="ms/q1" x={16} y={40} w={250} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={141} y={66} mono>
        {'includes("พิซซ่า")'}
      </T>
      <T x={141} y={112} fill={ok} weight={600}>
        เจอ 1 จาน
      </T>

      <SketchRect seedKey="ms/q2" x={16} y={132} w={250} h={52} rounded stroke={danger} strokeWidth={2.2} />
      <T x={141} y={158}>
        ของกินแป้งกับชีส
      </T>
      <T x={141} y={204} fill={danger} weight={700}>
        ไม่พบ
      </T>

      <SketchLine seedKey="ms/div" x1={278} y1={36} x2={278} y2={222} stroke={MUTED} strokeWidth={1} dashed />

      <SketchRect seedKey="ms/menu" x={292} y={36} w={152} h={186} rounded stroke={INK} strokeWidth={1.6} />
      <T x={368} y={58} weight={700}>
        เมนู
      </T>
      {[
        ['พิซซ่า', '120'],
        ['พาสต้า', '150'],
        ['ส้มตำ', '80'],
      ].map(([name, price], index) => (
        <g key={name}>
          <SketchRect seedKey={`ms/row/${name}`} x={302} y={76 + index * 40} w={132} h={30} rounded stroke={MUTED} strokeWidth={1.1} />
          <T x={312} y={91 + index * 40} anchor="start">
            {name}
          </T>
          <T x={424} y={91 + index * 40} anchor="end" mono fill={MUTED}>
            {price}
          </T>
        </g>
      ))}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: the flavour map — one text is one point                    */
/* ------------------------------------------------------------------ */

export type MapStep = 'idea' | 'near';

// The same points on every slide: pizza and pasta near each other, the question near both,
// the rain and the cat far away. The coordinates are the illustration; the slide says so.
const POINTS = [
  { text: 'พิซซ่า', x: 160, y: 118, lx: 160, ly: 94 },
  { text: 'พาสต้า', x: 212, y: 148, lx: 246, ly: 148, anchor: 'start' as const },
  { text: 'ส้มตำ', x: 386, y: 96, lx: 386, ly: 72 },
  { text: 'แมว', x: 104, y: 248, lx: 104, ly: 274 },
  { text: 'ฝนตก', x: 386, y: 254, lx: 386, ly: 280 },
];

/** The restaurant's flavour map: each text is one point; close points mean close meanings. */
export function FlavourMap({ step }: { step: MapStep }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const danger = roleColour('danger');

  return (
    <Svg label="แผนที่รสชาติ ภาพย่อสองมิติ: พิซซ่าและพาสต้าอยู่ใกล้กัน คำถามอยู่ใกล้ทั้งคู่ ฝนตกกับแมวอยู่ไกล">
      <T x={16} y={22} anchor="start" weight={700}>
        แผนที่รสชาติ · 2 มิติ
      </T>

      <SketchLine seedKey="mm/x" x1={52} y1={190} x2={444} y2={190} stroke={MUTED} strokeWidth={1} dashed />
      <SketchLine seedKey="mm/y" x1={70} y1={60} x2={70} y2={296} stroke={MUTED} strokeWidth={1} dashed />

      {POINTS.map((point) => (
        <g key={point.text}>
          <SketchEllipse seedKey={`mm/p/${point.text}`} cx={point.x} cy={point.y} w={16} h={16} stroke={INK} strokeWidth={1.8} />
          <T x={point.lx} y={point.ly} anchor={point.anchor}>
            {point.text}
          </T>
        </g>
      ))}

      {/* the question: a paraphrase that shares no word with the menu */}
      <SketchEllipse seedKey="mm/q" cx={176} cy={168} w={34} h={34} stroke={accent} strokeWidth={2} dashed />
      <SketchEllipse seedKey="mm/qp" cx={176} cy={168} w={14} h={14} stroke={accent} strokeWidth={3} fill={accent} fillOpacity={0.9} />
      <T x={176} y={220} fill={accent} weight={600}>
        ของกินแป้ง
      </T>

      {step === 'near' ? (
        <>
          <SketchLine seedKey="mm/near" x1={190} y1={160} x2={204} y2={152} stroke={ok} strokeWidth={2.4} dashed />
          <T x={116} y={158} anchor="end" fill={ok} weight={600}>
            ใกล้
          </T>
          <SketchLine seedKey="mm/far" x1={188} y1={178} x2={372} y2={248} stroke={danger} strokeWidth={2} dashed />
          <T x={300} y={226} fill={danger} weight={600}>
            ไกล
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: one text's vector                                          */
/* ------------------------------------------------------------------ */

const VALUES = ['-0.0145', '0.0169', '0.0555', '-0.0145', '0.0205', '0.0210', '0.0581', '0.0389'];

function Cells({ lit = -1, top }: { lit?: number; top: number }) {
  const accent = roleColour('accent');
  return (
    <>
      {VALUES.map((value, index) => {
        const x = 36 + (index % 4) * 99;
        const y = index < 4 ? top : top + 44;
        const on = index === lit;
        return (
          <g key={value + index}>
            <SketchRect
              seedKey={`vc/cell/${index}`}
              x={x}
              y={y}
              w={92}
              h={36}
              rounded
              stroke={on ? accent : MUTED}
              strokeWidth={on ? 2.4 : 1.2}
              fill={on ? accent : undefined}
              fillOpacity={on ? 0.12 : undefined}
            />
            <T x={x + 46} y={y + 18} mono fill={on ? accent : INK} weight={on ? 700 : undefined}>
              {value}
            </T>
          </g>
        );
      })}
    </>
  );
}

/** One sentence above, its one vector below; `coords` isolates one number of the vector. */
export function VectorCard({ step }: { step: 'whole' | 'coords' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  return (
    <Svg label="หนึ่งข้อความได้ vector หนึ่งชุด 1,024 ตัว แต่ละตัวคือพิกัดหนึ่งแกน">
      <SketchRect seedKey="vc/text" x={30} y={26} w={400} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={54}>
        ฉันชอบกินพิซซ่า
      </T>
      <SketchArrow seedKey="vc/arrow" x1={230} y1={86} x2={230} y2={step === 'coords' ? 96 : 126} stroke={accent} strokeWidth={2.4} />
      {step === 'whole' ? (
        <T x={258} y={106} anchor="start" fill={accent} weight={600}>
          1 vector
        </T>
      ) : null}

      <SketchRect seedKey="vc/card" x={24} y={step === 'coords' ? 100 : 130} w={412} h={step === 'coords' ? 146 : 158} rounded stroke={accent} strokeWidth={2} />
      <T x={230} y={step === 'coords' ? 118 : 148} fill={accent} weight={700}>
        vector
      </T>

      <Cells lit={step === 'coords' ? 0 : -1} top={step === 'coords' ? 136 : 168} />

      {step === 'whole' ? (
        <T x={230} y={276} fill={MUTED}>
          อีก 1,016 ตัว · รวม 1,024
        </T>
      ) : (
        <>
          <T x={110} y={270} fill={MUTED}>
            1 ตัวเลข
          </T>
          <T x={110} y={300} size={24} mono fill={accent} weight={700}>
            −0.0145
          </T>
          <T x={320} y={300} fill={danger} weight={600}>
            อ่านเดี่ยวไม่ได้
          </T>
        </>
      )}
    </Svg>
  );
}

/** Two texts of very different length, both vectors of 1,024 numbers. */
export function SameLength() {
  const ok = roleColour('success');

  return (
    <Svg h={280} label="ข้อความ 15 ตัวอักษรกับ 105 ตัวอักษร ต่างก็ได้ vector 1,024 ช่องเท่ากัน">
      <SketchRect seedKey="sl/short" x={16} y={30} w={190} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={111} y={58}>
        15 ตัวอักษร
      </T>
      <SketchRect seedKey="sl/long" x={254} y={30} w={190} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={349} y={58}>
        105 ตัวอักษร
      </T>

      <SketchArrow seedKey="sl/a1" x1={111} y1={90} x2={111} y2={118} stroke={MUTED} strokeWidth={1.8} />
      <SketchArrow seedKey="sl/a2" x1={349} y1={90} x2={349} y2={118} stroke={MUTED} strokeWidth={1.8} />

      <SketchRect seedKey="sl/b1" x={16} y={122} w={190} h={56} rounded stroke={ok} strokeWidth={2} fill={ok} fillOpacity={0.08} />
      <T x={111} y={150} mono fill={ok} weight={700}>
        1024
      </T>
      <SketchRect seedKey="sl/b2" x={254} y={122} w={190} h={56} rounded stroke={ok} strokeWidth={2} fill={ok} fillOpacity={0.08} />
      <T x={349} y={150} mono fill={ok} weight={700}>
        1024
      </T>

      <T x={230} y={222} fill={ok} weight={700}>
        เท่ากัน
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: the /embeddings counter                                    */
/* ------------------------------------------------------------------ */

export type DeskStep = 'call' | 'trace' | 'model' | 'input' | 'response' | 'wrongpath' | 'missing';

const NOTE: Record<DeskStep, { text: string; tone: 'ink' | 'accent' | 'danger' | 'success' }> = {
  call: { text: 'ข้อความละใบ', tone: 'ink' },
  trace: { text: 'POST /embeddings', tone: 'accent' },
  model: { text: 'model = mistral-embed', tone: 'accent' },
  input: { text: 'input = array ของข้อความ', tone: 'accent' },
  response: { text: 'ตัวเลขอยู่ใน .embedding', tone: 'accent' },
  wrongpath: { text: 'choices ไม่มี', tone: 'danger' },
  missing: { text: 'ลืม .embedding', tone: 'danger' },
};

/** Our code sends texts to /embeddings; the counter returns one vector card per text. */
export function EmbedDesk({ step }: { step: DeskStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const note = NOTE[step];
  const tone = { ink: INK, accent, danger, success: ok }[note.tone];
  const dimCode = step === 'response' || step === 'wrongpath' || step === 'missing';
  const dimCounter = step === 'wrongpath' || step === 'missing';
  const inputs = step === 'input' ? ['[0] พิซซ่า', '[1] ฝนตก', '[2] แมว'] : ['[0] พิซซ่า', '[1] ฝนตก'];

  return (
    <Svg label="โค้ดเราเรียก embed() ส่งข้อความไปที่ /embeddings พร้อมชื่อโมเดล ได้คำตอบเป็นการ์ด vector หนึ่งใบต่อข้อความ">
      {/* our code */}
      <g opacity={dimCode ? 0.3 : 1}>
        <SketchRect seedKey="ed/code" x={6} y={64} w={104} h={116} rounded stroke={INK} strokeWidth={1.6} />
        <T x={58} y={86} weight={700}>
          โค้ดเรา
        </T>
        <T x={58} y={122} mono fill={step === 'trace' ? accent : INK} weight={step === 'trace' ? 700 : undefined}>
          embed()
        </T>
        <T x={58} y={154}>
          2 ข้อความ
        </T>
      </g>
      <SketchArrow seedKey="ed/req" x1={112} y1={122} x2={126} y2={122} stroke={accent} strokeWidth={2.4} />

      {/* the counter */}
      <g opacity={dimCounter ? 0.3 : 1}>
        <SketchRect seedKey="ed/counter" x={124} y={36} w={168} h={210} rounded stroke={INK} strokeWidth={1.8} />
        <T x={208} y={58} weight={700}>
          /embeddings
        </T>
        <SketchRect
          seedKey="ed/model"
          x={132}
          y={72}
          w={152}
          h={36}
          rounded
          stroke={step === 'model' ? accent : MUTED}
          strokeWidth={step === 'model' ? 2.4 : 1.2}
          fill={step === 'model' ? accent : undefined}
          fillOpacity={step === 'model' ? 0.1 : undefined}
        />
        <T x={208} y={90} mono fill={step === 'model' ? accent : INK} weight={step === 'model' ? 600 : undefined}>
          mistral-embed
        </T>
        <T x={208} y={128} fill={MUTED}>
          input
        </T>
        {inputs.map((text, index) => (
          <T
            key={text}
            x={208}
            y={152 + index * 26}
            mono
            fill={step === 'trace' && index === 0 ? accent : step === 'input' ? accent : INK}
            weight={step === 'trace' && index === 0 ? 600 : step === 'input' ? 600 : undefined}
          >
            {text}
          </T>
        ))}
      </g>
      <SketchArrow seedKey="ed/res" x1={294} y1={122} x2={308} y2={122} stroke={MUTED} strokeWidth={1.8} />

      {/* the answer */}
      <SketchRect
        seedKey="ed/answer"
        x={310}
        y={36}
        w={144}
        h={244}
        rounded
        stroke={step === 'wrongpath' ? danger : INK}
        strokeWidth={step === 'wrongpath' ? 2.4 : 1.8}
      />
      <T x={382} y={58} weight={700} fill={step === 'wrongpath' ? danger : INK}>
        {step === 'wrongpath' ? 'คำตอบแชต' : 'คำตอบ'}
      </T>

      {step === 'response' ? (
        <>
          <T x={322} y={86} anchor="start" mono>
            data
          </T>
          <SketchRect seedKey="ed/item0" x={318} y={98} w={128} h={82} rounded stroke={INK} strokeWidth={1.2} />
          <T x={330} y={116} anchor="start" mono>
            [0]
          </T>
          <SketchRect seedKey="ed/emb0" x={322} y={126} w={120} h={26} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.12} />
          <T x={382} y={139} mono fill={accent} weight={700}>
            .embedding
          </T>
          <T x={330} y={166} anchor="start" mono fill={MUTED}>
            1024
          </T>
          <SketchRect seedKey="ed/item1" x={318} y={190} w={128} h={30} rounded stroke={INK} strokeWidth={1.2} />
          <T x={330} y={205} anchor="start" mono>
            [1]
          </T>
        </>
      ) : step === 'wrongpath' ? (
        <>
          <T x={382} y={92} mono fill={MUTED}>
            choices
          </T>
          <SketchLine seedKey="ed/wrong" x1={342} y1={92} x2={422} y2={92} stroke={danger} strokeWidth={2.4} />
          <T x={382} y={130} fill={danger} weight={700}>
            ไม่มี
          </T>
          <T x={382} y={168} mono fill={accent}>
            .embedding
          </T>
          <SketchArrow seedKey="ed/ok" x1={382} y1={184} x2={382} y2={202} stroke={ok} strokeWidth={2.2} />
          <T x={382} y={220} fill={ok} weight={600}>
            ทางที่ถูก
          </T>
        </>
      ) : step === 'missing' ? (
        <>
          <T x={382} y={84} mono>
            data[0]
          </T>
          <SketchRect seedKey="ed/obj" x={318} y={96} w={128} h={54} rounded stroke={INK} strokeWidth={1.3} />
          <T x={382} y={114} mono>
            object
          </T>
          <T x={382} y={136} mono fill={accent}>
            .embedding
          </T>
          <T x={382} y={174} mono fill={danger}>
            length
          </T>
          <T x={382} y={200} fill={danger} weight={700}>
            undefined
          </T>
          <SketchArrow seedKey="ed/down" x1={382} y1={214} x2={382} y2={230} stroke={ok} strokeWidth={2} />
          <T x={382} y={246} fill={ok} weight={600}>
            1024
          </T>
        </>
      ) : (
        <>
          {(step === 'input' ? [0, 1, 2] : [0, 1]).map((n) => {
            const on = step === 'input' || (step === 'trace' && n === 0);
            return (
              <g key={n}>
                <SketchRect
                  seedKey={`ed/card/${n}`}
                  x={318}
                  y={76 + n * 44}
                  w={128}
                  h={36}
                  rounded
                  stroke={on ? accent : INK}
                  strokeWidth={on ? 2 : 1.4}
                  fill={on ? accent : undefined}
                  fillOpacity={on ? 0.08 : undefined}
                />
                <T x={330} y={94 + n * 44} anchor="start" mono>
                  [{n}]
                </T>
                <T x={434} y={94 + n * 44} anchor="end" mono fill={on ? accent : MUTED}>
                  1024
                </T>
              </g>
            );
          })}
          <T x={382} y={step === 'input' ? 246 : 196} fill={MUTED}>
            ข้อความละใบ
          </T>
        </>
      )}

      {step === 'call' ? null : (
        <T x={230} y={304} fill={tone} weight={note.tone === 'ink' ? undefined : 700}>
          {note.text}
        </T>
      )}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the vector shelf — embed once, then reuse                  */
/* ------------------------------------------------------------------ */

export type ShelfStep = 'shelf' | 'cost' | 'store' | 'same' | 'when' | 'wrong' | 'chat';

function DocCard({
  x,
  y,
  title,
  sub = '1024',
  lit = false,
  subTone = MUTED,
  dim = false,
}: {
  x: number;
  y: number;
  title: string;
  sub?: string;
  lit?: boolean;
  subTone?: string;
  dim?: boolean;
}) {
  const accent = roleColour('accent');
  return (
    <g opacity={dim ? 0.25 : 1}>
      <SketchRect
        seedKey={`vs/doc/${title}/${sub}`}
        x={x}
        y={y}
        w={124}
        h={56}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.2 : 1.3}
        fill={lit ? accent : undefined}
        fillOpacity={lit ? 0.08 : undefined}
      />
      <T x={x + 12} y={y + 14} anchor="start" weight={lit ? 600 : undefined}>
        {title}
      </T>
      <T x={x + 12} y={y + 44} anchor="start" mono fill={subTone}>
        {sub}
      </T>
    </g>
  );
}

export function VectorShelf({ step }: { step: ShelfStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const dimShelf = step === 'cost' || step === 'wrong' || step === 'chat';

  return (
    <Svg label="ชั้นเก็บการ์ด vector: embed เอกสารครั้งเดียวแล้วหยิบใช้ซ้ำ">
      <g opacity={dimShelf ? 0.3 : 1}>
        <SketchRect seedKey="vs/shelf" x={10} y={52} w={292} h={210} rounded stroke={INK} strokeWidth={1.8} />
        <T x={156} y={74} weight={700}>
          ชั้นเก็บ vector
        </T>
        <SketchLine seedKey="vs/shelf1" x1={20} y1={147} x2={292} y2={147} stroke={MUTED} strokeWidth={1.2} />
        <SketchLine seedKey="vs/shelf2" x1={20} y1={213} x2={292} y2={213} stroke={MUTED} strokeWidth={1.2} />

        {step === 'same' ? (
          <>
            <DocCard x={20} y={86} title="พิซซ่า 1" lit />
            <DocCard x={152} y={86} title="พิซซ่า 2" lit />
            <DocCard x={20} y={152} title="ฝนตก" dim />
            <DocCard x={152} y={152} title="แมว" dim />
          </>
        ) : step === 'when' ? (
          <>
            <DocCard x={20} y={86} title="พิซซ่า" sub="ใช้ซ้ำ" subTone={ok} />
            <DocCard x={152} y={86} title="พาสต้า" sub="embed ใหม่" lit subTone={accent} />
            <DocCard x={20} y={152} title="ฝนตก" dim />
            <DocCard x={152} y={152} title="แมว" dim />
          </>
        ) : (
          <>
            <DocCard x={20} y={86} title="พิซซ่า" lit={step === 'store'} subTone={step === 'store' ? accent : MUTED} />
            <DocCard x={152} y={86} title="พาสต้า" dim={step === 'store'} />
            <DocCard x={20} y={152} title="ฝนตก" dim={step === 'store'} />
            <DocCard x={152} y={152} title="แมว" dim={step === 'store'} />
          </>
        )}
      </g>

      <SketchRect seedKey="vs/panel" x={310} y={52} w={140} h={210} rounded stroke={dimShelf ? danger : INK} strokeWidth={dimShelf ? 2.2 : 1.6} />

      {step === 'shelf' ? (
        <>
          <T x={380} y={96} weight={700}>
            embed
          </T>
          <T x={380} y={132} fill={accent} weight={600}>
            ครั้งเดียว
          </T>
          <T x={380} y={184} fill={MUTED}>
            เก็บไว้ใช้
          </T>
        </>
      ) : null}

      {step === 'cost' ? (
        <>
          <T x={380} y={84} weight={700}>
            token
          </T>
          <T x={380} y={110} fill={MUTED}>
            ขาเข้า
          </T>
          <SketchRect seedKey="vs/meter" x={322} y={130} w={116} h={18} rounded stroke={INK} strokeWidth={1.2} />
          <SketchRect seedKey="vs/fill" x={324} y={132} w={108} h={14} rounded stroke={accent} strokeWidth={0} fill={accent} fillOpacity={0.5} />
          <T x={380} y={174} fill={accent} weight={600}>
            จ่ายทุกครั้ง
          </T>
          <T x={380} y={210} fill={MUTED}>
            ไม่เก็บ
          </T>
        </>
      ) : null}

      {step === 'store' ? (
        <>
          <T x={380} y={96} weight={700}>
            ข้อความ
          </T>
          <T x={380} y={132} fill={accent} weight={600}>
            + vector
          </T>
          <T x={380} y={184} fill={MUTED}>
            คู่กัน
          </T>
        </>
      ) : null}

      {step === 'same' ? (
        <>
          <T x={380} y={88} weight={700}>
            embed ซ้ำ
          </T>
          <T x={380} y={126} mono fill={accent} weight={600}>
            0.000012
          </T>
          <T x={380} y={166} fill={MUTED}>
            ไม่เป๊ะ
          </T>
          <T x={380} y={206} fill={MUTED}>
            เก็บไว้ใช้
          </T>
        </>
      ) : null}

      {step === 'when' ? (
        <>
          <T x={380} y={92} fill={ok} weight={700}>
            เดิม
          </T>
          <T x={380} y={120} fill={ok}>
            ใช้ซ้ำ
          </T>
          <T x={380} y={168} fill={accent} weight={700}>
            แก้/ใหม่
          </T>
          <T x={380} y={196} fill={accent}>
            embed ใหม่
          </T>
        </>
      ) : null}

      {step === 'wrong' ? (
        <>
          <T x={380} y={84} fill={danger} weight={700}>
            embed
          </T>
          <T x={380} y={110} fill={danger}>
            ทุกครั้ง
          </T>
          <SketchEllipse seedKey="vs/cycle" cx={380} cy={158} w={62} h={40} stroke={danger} strokeWidth={2} dashed />
          <SketchArrow seedKey="vs/c1" x1={356} y1={170} x2={352} y2={160} stroke={danger} strokeWidth={1.8} />
          <SketchArrow seedKey="vs/c2" x1={404} y1={146} x2={408} y2={156} stroke={danger} strokeWidth={1.8} />
          <T x={380} y={224} fill={danger} weight={700}>
            จ่ายซ้ำ
          </T>
        </>
      ) : null}

      {step === 'chat' ? (
        <>
          <T x={380} y={82} weight={700}>
            vector
          </T>
          <SketchRect seedKey="vs/chat" x={320} y={98} w={120} h={46} rounded stroke={danger} strokeWidth={1.8} />
          <T x={380} y={121} mono>
            [ … ]
          </T>
          <SketchArrow seedKey="vs/chatarrow" x1={380} y1={150} x2={380} y2={168} stroke={danger} strokeWidth={2} />
          <T x={380} y={190} size={20} fill={danger} weight={700}>
            400
          </T>
          <T x={380} y={222} fill={MUTED}>
            content
          </T>
        </>
      ) : null}
    </Svg>
  );
}
